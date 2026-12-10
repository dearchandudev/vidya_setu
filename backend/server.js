require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'vidyasetu_secret_key_2026';

// Middleware to verify JWT token for protected routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied. Please log in.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired session.' });
    req.user = user;
    next();
  });
}

// Health Check Route
app.get('/', (req, res) => {
  res.json({ message: 'VidyaSetu API is running!' });
});

// ==========================================
// MODULE 1: STUDENT REGISTRATION & LOGIN
// ==========================================

// 1. Register Student
app.post('/api/auth/register', async (req, res) => {
  try {
    const { full_name, email, phone, password, education_level, preferred_language } = req.body;

    if (!full_name || (!email && !phone) || !password || !education_level) {
      return res.status(400).json({ error: 'Name, email or phone, password, and education level are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existing = await pool.query(
      'SELECT * FROM students WHERE (email = $1 AND $1 IS NOT NULL) OR (phone = $2 AND $2 IS NOT NULL)',
      [email || null, phone || null]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'An account with this email or phone already exists.' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const newStudent = await pool.query(
      `INSERT INTO students (full_name, email, phone, password_hash, education_level, preferred_language)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING student_id, full_name, email, phone, education_level, preferred_language, role`,
      [full_name, email || null, phone || null, password_hash, education_level, preferred_language || 'English']
    );

    const student = newStudent.rows[0];
    const token = jwt.sign({ student_id: student.student_id, role: student.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ message: 'Registration successful!', token, student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

// 2. Login Student (using Email or Phone)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ error: 'Email/phone and password are required.' });
    }

    const result = await pool.query(
      'SELECT * FROM students WHERE email = $1 OR phone = $1',
      [identifier]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const student = result.rows[0];
    const isMatch = await bcrypt.compare(password, student.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ student_id: student.student_id, role: student.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful!',
      token,
      student: {
        student_id: student.student_id,
        full_name: student.full_name,
        email: student.email,
        phone: student.phone,
        education_level: student.education_level,
        preferred_language: student.preferred_language,
        role: student.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

// 3. View Profile
app.get('/api/profile', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT student_id, full_name, email, phone, education_level, preferred_language, role FROM students WHERE student_id = $1',
      [req.user.student_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching profile.' });
  }
});

// 4. Update Profile
app.put('/api/profile', authenticateToken, async (req, res) => {
  try {
    const { full_name, education_level, preferred_language } = req.body;
    const result = await pool.query(
      `UPDATE students 
       SET full_name = COALESCE($1, full_name),
           education_level = COALESCE($2, education_level),
           preferred_language = COALESCE($3, preferred_language)
       WHERE student_id = $4
       RETURNING student_id, full_name, email, phone, education_level, preferred_language, role`,
      [full_name, education_level, preferred_language, req.user.student_id]
    );
    res.json({ message: 'Profile updated!', student: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Error updating profile.' });
  }
});

// ==========================================
// MODULE 2: ANNOUNCEMENTS (DASHBOARD)
// ==========================================
app.get('/api/announcements', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM announcements WHERE is_active = TRUE ORDER BY publish_date DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching announcements.' });
  }
});

// ==========================================
// MODULE 3: SCHOLARSHIP FINDER
// ==========================================
app.get('/api/scholarships', async (req, res) => {
  try {
    const { search, education_level, region } = req.query;
    let query = 'SELECT * FROM scholarships WHERE is_active = TRUE';
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (title ILIKE $${params.length} OR provider ILIKE $${params.length})`;
    }
    if (education_level && education_level !== 'All') {
      params.push(education_level);
      query += ` AND education_level = $${params.length}`;
    }
    if (region && region !== 'All') {
      params.push(region);
      query += ` AND region = $${params.length}`;
    }

    query += ' ORDER BY scholarship_id DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching scholarships.' });
  }
});

// ==========================================
// MODULE 4: FREE LEARNING HUB
// ==========================================
app.get('/api/resources', async (req, res) => {
  try {
    const { education_level, subject, language } = req.query;
    let query = 'SELECT * FROM resources WHERE 1=1';
    const params = [];

    if (education_level && education_level !== 'All') {
      params.push(education_level);
      query += ` AND education_level = $${params.length}`;
    }
    if (subject && subject !== 'All') {
      params.push(subject);
      query += ` AND subject ILIKE $${params.length}`;
    }
    if (language && language !== 'All') {
      params.push(language);
      query += ` AND language = $${params.length}`;
    }

    query += ' ORDER BY resource_id DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching learning resources.' });
  }
});

// ==========================================
// MODULE 7: AI STUDY ASSISTANT (AUTO-DISCOVERY + FALLBACK)
// ==========================================
let cachedLiveModels = null;

async function getAvailableGeminiModels(apiKey) {
  if (cachedLiveModels && cachedLiveModels.length > 0) {
    return cachedLiveModels;
  }
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    const data = await res.json();
    if (res.ok && Array.isArray(data.models)) {
      const valid = data.models
        .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
        .map((m) => m.name.replace('models/', ''));

      const flashModels = valid.filter((name) => name.includes('flash'));
      cachedLiveModels = flashModels.length > 0 ? flashModels : valid;
      return cachedLiveModels;
    }
  } catch (e) {
    console.warn('Could not fetch live model list:', e.message);
  }
  return [];
}

app.post('/api/ai/explain', async (req, res) => {
  try {
    const { topic, language, education_level } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Please enter a topic or question.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is missing in backend/.env' });
    }

    const targetLang = language === 'Telugu' ? 'Telugu' : 'English';
    const level = education_level || '10th to Degree';

    const prompt = `You are VidyaSetu AI Study Assistant for Indian students (${level} level).
Explain the following topic clearly in ${targetLang} using simple, student-friendly language:
Topic: "${topic}"

Structure your answer cleanly with:
1. Simple Explanation (2-3 short paragraphs)
2. Key Revision Points (3-4 bullet points)
3. 2 Quick Practice Questions for self-testing`;

    const liveModels = await getAvailableGeminiModels(apiKey);
    const modelsToTry = [
      ...new Set([
        process.env.GEMINI_MODEL,
        'gemini-3.8-flash',
        'gemini-3.5-flash-lite',
        'gemini-2.5-flash',
        ...liveModels,
      ].filter(Boolean)),
    ];

    let lastErrorMessage = 'Gemini API request failed.';

    for (const model of modelsToTry) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        const answer =
          data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
        return res.json({ answer });
      }

      lastErrorMessage = data.error?.message || lastErrorMessage;
      console.warn(`Model ${model} skipped (${response.status}): ${lastErrorMessage}`);

      if ([400, 404, 429, 503].includes(response.status)) {
        if (response.status === 400 || response.status === 404) {
          cachedLiveModels = null;
        }
        continue;
      }

      break;
    }

    return res.status(500).json({ error: lastErrorMessage });
  } catch (err) {
    console.error('Server AI Error:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`VidyaSetu backend server running on http://localhost:${PORT}`);
});