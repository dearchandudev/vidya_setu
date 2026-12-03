import { useState, useEffect } from 'react';
import API from '../api';

export default function Scholarships({ lang }) {
  const [scholarships, setScholarships] = useState([]);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [region, setRegion] = useState('All');
  const isTe = lang === 'Telugu';

  useEffect(() => {
    API.get('/scholarships', { params: { search, education_level: level, region } })
      .then((res) => setScholarships(res.data))
      .catch(console.error);
  }, [search, level, region]);

  return (
    <div>
      <div className="page-header">
        <h2>🎓 {isTe ? 'స్కాలర్‌షిప్ ఫైండర్' : 'Scholarship Finder'}</h2>
        <p style={{ color: 'var(--muted)' }}>
          {isTe
            ? 'దరఖాస్తు చేసే ముందు అధికారిక వెబ్‌సైట్‌లో నియమాలను నిర్ధారించుకోండి.'
            : 'Always verify eligibility, documents, and deadlines on the official portal.'}
        </p>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder={isTe ? 'స్కాలర్‌షిప్ పేరుతో వెతకండి...' : 'Search by title or provider...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: '220px' }}
        />
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="All">{isTe ? 'అన్ని స్థాయిలు' : 'All Education Levels'}</option>
          <option value="10th">10th Standard</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Degree">Degree</option>
        </select>
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="All">{isTe ? 'అన్ని ప్రాంతాలు' : 'All Regions'}</option>
          <option value="All India">All India</option>
          <option value="Telangana">Telangana</option>
          <option value="Andhra Pradesh">Andhra Pradesh</option>
        </select>
      </div>

      <div className="grid-2">
        {scholarships.map((s) => (
          <div className="card" key={s.scholarship_id}>
            <div>
              <span className="badge">{s.education_level}</span>
              <span className="badge">{s.region}</span>
              <span className="badge verified">{s.verification_status}</span>
            </div>
            <h3 style={{ margin: '0.6rem 0' }}>{s.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              <strong>Provider:</strong> {s.provider}
            </p>
            <p style={{ fontSize: '0.9rem', margin: '0.5rem 0' }}>
              <strong>Eligibility:</strong> {s.eligibility}
            </p>
            <a
              href={s.official_url}
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
              style={{ display: 'inline-block', textDecoration: 'none', marginTop: '0.6rem' }}
            >
              {isTe ? 'అధికారిక వెబ్‌సైట్‌కి వెళ్ళండి ↗' : 'Visit Official Portal ↗'}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}