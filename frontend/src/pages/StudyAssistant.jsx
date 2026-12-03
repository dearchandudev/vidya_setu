import { useState } from 'react';
import API from '../api';

export default function StudyAssistant({ lang, user }) {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState(user?.education_level || '10th');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isTe = lang === 'Telugu';

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');
    setAnswer('');

    try {
      const res = await API.post('/ai/explain', {
        topic,
        language: lang,
        education_level: level,
      });
      setAnswer(res.data.answer);
    } catch (err) {
      setError(err.response?.data?.error || 'Server error. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <span className="badge">Module 7 · AI Study Assistant</span>
      <h2 style={{ margin: '0.5rem 0' }}>
        ✨ {isTe ? 'AI స్టడీ అసిస్టెంట్' : 'AI Study Assistant'}
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
        {isTe
          ? 'గమనిక: AI సమాధానాలలో తప్పులు ఉండవచ్చు. ముఖ్యమైన పరీక్షా అంశాలను అధికారిక పాఠ్యపుస్తకాలతో సరిచూసుకోండి.'
          : 'Note: AI answers can contain mistakes. Always verify important exam facts with official textbooks.'}
      </p>

      <form onSubmit={handleAsk} className="filter-bar">
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="10th">10th Standard</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Degree">Degree</option>
        </select>

        <input
          type="text"
          placeholder={
            isTe
              ? 'ఉదా: న్యూటన్ నియమాలు, 10వ తరగతి సిలబస్, Python loops...'
              : 'e.g., Newton’s Laws, 10th class syllabus, Photosynthesis...'
          }
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{ flex: 1, minWidth: '220px' }}
          required
        />

        <button type="submit" className="primary-btn" disabled={loading}>
          {loading
            ? isTe
              ? 'వివరిస్తోంది...'
              : 'Explaining...'
            : isTe
              ? 'వివరించండి'
              : 'Explain Topic'}
        </button>
      </form>

      {error && <div className="error-msg">{error}</div>}

      {answer && (
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid var(--border)',
            borderLeft: '4px solid var(--accent)',
            padding: '1.2rem',
            borderRadius: '8px',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.7',
          }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}