import { useState } from 'react';

export default function Community({ user, setTab }) {
  const [topic, setTopic] = useState('Scholarships');
  const [questionText, setQuestionText] = useState('');
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Ananya (Intermediate)',
      topic: 'Scholarships',
      text: 'Which documents are needed for Post-Matric scholarship renewal?',
      replies: ['Previous year marksheet, income certificate, and bank passbook copy.'],
    },
    {
      id: 2,
      author: 'Karthik (Degree)',
      topic: 'Exams',
      text: 'Best free resources to practice Python basics in Telugu or English?',
      replies: ['Check the NPTEL Programming in Python course in the Learning Hub!'],
    },
  ]);

  const handlePost = (e) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setPosts([
      {
        id: Date.now(),
        author: `${user.full_name} (${user.education_level})`,
        topic,
        text: questionText,
        replies: [],
      },
      ...posts,
    ]);
    setQuestionText('');
  };

  return (
    <div>
      <div className="page-header">
        <h2>💬 Student Community</h2>
        <p style={{ color: 'var(--muted)' }}>
          Ask study, exam, and scholarship questions. Never share phone numbers or personal addresses.
        </p>
      </div>

      {user ? (
        <form className="card" onSubmit={handlePost} style={{ marginBottom: '1.5rem' }}>
          <div className="filter-bar" style={{ marginBottom: '0.8rem' }}>
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="Scholarships">Scholarships</option>
              <option value="Subjects">Subjects</option>
              <option value="Exams">Exams</option>
              <option value="Career">Career</option>
            </select>
            <input
              type="text"
              placeholder="Write your question here..."
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              style={{ flex: 1 }}
              required
            />
            <button type="submit" className="primary-btn">Post Question</button>
          </div>
        </form>
      ) : (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <p>
            Please{' '}
            <span style={{ color: 'var(--accent)', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setTab('auth')}>
              log in
            </span>{' '}
            to post questions and replies.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {posts.map((p) => (
          <div className="card" key={p.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="badge">{p.topic}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Posted by {p.author}</span>
            </div>
            <h4 style={{ margin: '0.5rem 0' }}>{p.text}</h4>
            {p.replies.map((r, i) => (
              <p key={i} style={{ fontSize: '0.9rem', background: '#f1f5f9', padding: '0.5rem 0.8rem', borderRadius: '6px', marginTop: '0.4rem' }}>
                ↳ {r}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}