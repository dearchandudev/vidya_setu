import { useState, useEffect } from 'react';
import API from '../api';

export default function LearningHub({ lang }) {
  const [resources, setResources] = useState([]);
  const [level, setLevel] = useState('All');
  const [resLang, setResLang] = useState('All');
  const isTe = lang === 'Telugu';

  useEffect(() => {
    API.get('/resources', { params: { education_level: level, language: resLang } })
      .then((res) => setResources(res.data))
      .catch(console.error);
  }, [level, resLang]);

  return (
    <div>
      <div className="page-header">
        <h2>📚 {isTe ? 'ఉచిత లెర్నింగ్ హబ్' : 'Free Learning Hub'}</h2>
        <p style={{ color: 'var(--muted)' }}>
          {isTe
            ? 'DIKSHA, NPTEL మరియు SWAYAM నుండి నమ్మకమైన స్టడీ మెటీరియల్.'
            : 'Trusted notes, videos, and courses organized by education level and language.'}
        </p>
      </div>

      <div className="filter-bar">
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="All">{isTe ? 'అన్ని స్థాయిలు' : 'All Levels'}</option>
          <option value="10th">10th Standard</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Degree">Degree</option>
        </select>
        <select value={resLang} onChange={(e) => setResLang(e.target.value)}>
          <option value="All">{isTe ? 'అన్ని భాషలు' : 'All Languages'}</option>
          <option value="English">English</option>
          <option value="Telugu">Telugu</option>
        </select>
      </div>

      <div className="grid-2">
        {resources.map((r) => (
          <div className="card" key={r.resource_id}>
            <div>
              <span className="badge">{r.education_level}</span>
              <span className="badge">{r.subject}</span>
              <span className="badge verified">{r.language}</span>
            </div>
            <h3 style={{ margin: '0.6rem 0' }}>{r.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.8rem' }}>
              {r.description}
            </p>
            <a
              href={r.resource_url}
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
              style={{ display: 'inline-block', textDecoration: 'none' }}
            >
              {isTe ? 'మెటీరియల్ తెరవండి ↗' : 'Open Resource ↗'}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}