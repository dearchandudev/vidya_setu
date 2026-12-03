import { useState } from 'react';

const PATHWAYS = {
  '10th': [
    {
      stream: 'Intermediate (MPC / BiPC / MEC / CEC)',
      type: 'Academic',
      exams: 'TS/AP Board Exams, POLYCET',
      steps: 'Choose MPC for Engineering/IT, BiPC for Medical/Life Sciences, or MEC/CEC for Commerce & CA.',
    },
    {
      stream: 'Diploma in Engineering (Polytechnic)',
      type: 'IT & Core Technical',
      exams: 'POLYCET',
      steps: '3-year practical diploma in CSE, ECE, Mechanical, or Civil with direct lateral entry into B.Tech 2nd year.',
    },
    {
      stream: 'ITI & Skill Certifications',
      type: 'Non-IT & Vocational',
      exams: 'Merit-based Admission',
      steps: '1–2 year job-oriented trades (Electrician, Fitter, COPA) for early employment or apprenticeships.',
    },
  ],
  Intermediate: [
    {
      stream: 'B.Tech / B.E. (Computer Science, AI/ML, ECE)',
      type: 'IT & Engineering',
      exams: 'JEE Main, TG EAPCET, AP EAPCET',
      steps: 'Focus on programming fundamentals, data structures, internships, and NPTEL certifications.',
    },
    {
      stream: 'Degree (B.Sc, B.Com, BBA, BA)',
      type: 'IT & Non-IT',
      exams: 'DOST / OAMDC / CUET',
      steps: 'Build domain skills alongside government exam prep (SSC, RRB, Banking) or MCA/MBA pathways.',
    },
    {
      stream: 'Medical & Allied Health (MBBS, B.Pharmacy, Nursing)',
      type: 'Non-IT Healthcare',
      exams: 'NEET-UG, EAPCET',
      steps: 'Verify official counselling schedules on NMC and state health university portals.',
    },
  ],
  Degree: [
    {
      stream: 'Software Development & AI/Data Roles',
      type: 'IT Career',
      exams: 'GATE, Company Placement Tests',
      steps: 'Build full-stack or data projects on GitHub, prepare DSA, and tailor your resume for internships.',
    },
    {
      stream: 'Government & Public Sector Exams',
      type: 'Non-IT Career',
      exams: 'UPSC, TSPSC/APPSC, RRB, SSC CGL, IBPS',
      steps: 'Follow official exam calendars, practice mock tests, and check age/eligibility criteria carefully.',
    },
    {
      stream: 'Higher Studies (M.Tech, MBA, MCA)',
      type: 'Post-Graduation',
      exams: 'GATE, CAT, ICET',
      steps: 'Target accredited institutions and apply for post-matric or AICTE PG scholarships.',
    },
  ],
};

export default function CareerGuidance({ lang }) {
  const [stage, setStage] = useState('10th');
  const isTe = lang === 'Telugu';

  return (
    <div>
      <div className="page-header">
        <h2>🧭 {isTe ? 'కెరీర్ గైడెన్స్' : 'Career Guidance'}</h2>
        <p style={{ color: 'var(--muted)' }}>
          {isTe
            ? 'ప్రవేశ పరీక్షలు మరియు అర్హత నియమాలను ఎల్లప్పుడూ అధికారిక వెబ్‌సైట్‌లలో సరిచూసుకోండి.'
            : 'Explore IT and non-IT pathways. Confirm admission and exam rules with official sources.'}
        </p>
      </div>

      <div className="filter-bar">
        {['10th', 'Intermediate', 'Degree'].map((lvl) => (
          <button
            key={lvl}
            className={`nav-btn ${stage === lvl ? 'active' : ''}`}
            style={{ border: '1px solid var(--border)' }}
            onClick={() => setStage(lvl)}
          >
            After {lvl}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {PATHWAYS[stage].map((item, idx) => (
          <div className="card" key={idx}>
            <span className="badge verified">{item.type}</span>
            <h3 style={{ margin: '0.6rem 0' }}>{item.stream}</h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '0.4rem' }}>
              <strong>Key Exams:</strong> {item.exams}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              <strong>Next Steps:</strong> {item.steps}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}