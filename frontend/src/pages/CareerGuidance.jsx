import { useState } from 'react';

const PATHWAYS = {
  '10th': [
    {
      stream: 'Intermediate (MPC / BiPC / MEC / CEC)',
      type: 'Academic',
      exams: 'TS/AP Board Exams, POLYCET',
      steps: 'Choose MPC for Engineering/IT, BiPC for Medical/Life Sciences, or MEC/CEC for Commerce & CA.',
      portalLabel: 'BIEAP / TSBIE Official',
      portalUrl: 'https://bie.ap.gov.in',
    },
    {
      stream: 'Diploma in Engineering (Polytechnic)',
      type: 'IT & Core Technical',
      exams: 'AP POLYCET, TG POLYCET',
      steps: '3-year practical diploma in CSE, ECE, Mechanical, or Civil with direct lateral entry into B.Tech 2nd year via ECET.',
      portalLabel: 'POLYCET Portal',
      portalUrl: 'https://polycetap.nic.in',
    },
    {
      stream: 'ITI & Skill Certifications',
      type: 'Non-IT & Vocational',
      exams: 'Merit-based Admission (NCVT / SCVT)',
      steps: '1–2 year job-oriented trades (Electrician, Fitter, COPA) for early employment or railway/PSU apprenticeships.',
      portalLabel: 'NCVT MIS Portal',
      portalUrl: 'https://www.ncvtmis.gov.in',
    },
    {
      stream: 'Paramedical & Medical Lab Tech (DMLT)',
      type: 'Healthcare Vocational',
      exams: 'State Paramedical Board Merit',
      steps: '2-year diploma in Medical Lab Technology, Ophthalmic Assistant, or Pharmacy Assistant for hospital & diagnostic careers.',
      portalLabel: 'AP Paramedical Board',
      portalUrl: 'https://appmb.ap.gov.in',
    },
    {
      stream: 'Defence & Uniformed Services (Agniveer / Sainik)',
      type: 'Defence & Public Service',
      exams: 'Indian Army / Navy / Air Force Agniveer',
      steps: 'Apply for 10th-pass Agniveer trades or join Intermediate (MPC) to prepare for UPSC NDA & Technical Entry.',
      portalLabel: 'Join Indian Army',
      portalUrl: 'https://joinindianarmy.nic.in',
    },
    {
      stream: 'PMKVY & Skill India Short-Term Courses',
      type: 'Skill & Entrepreneurship',
      exams: 'Direct Enrollment (Skill India Digital)',
      steps: '3–6 month free certified training in Data Entry, Solar Technician, Retail, or Automotive Service with placement support.',
      portalLabel: 'Skill India Digital',
      portalUrl: 'https://www.skillindiadigital.gov.in',
    },
  ],
  Intermediate: [
    {
      stream: 'B.Tech / B.E. (Computer Science, AI/ML, ECE)',
      type: 'IT & Engineering',
      exams: 'JEE Main, JEE Advanced, TG EAPCET, AP EAPCET',
      steps: 'Focus on programming fundamentals, data structures, internships, and NPTEL certifications.',
      portalLabel: 'JEE Main (NTA)',
      portalUrl: 'https://jeemain.nta.nic.in',
    },
    {
      stream: 'Degree (B.Sc, B.Com, BBA, BA)',
      type: 'IT & Non-IT',
      exams: 'DOST (TG) / OAMDC (AP) / CUET-UG',
      steps: 'Build domain skills alongside government exam prep (SSC, RRB, Banking) or MCA/MBA pathways.',
      portalLabel: 'CUET UG Portal',
      portalUrl: 'https://exams.nta.ac.in/CUET-UG',
    },
    {
      stream: 'Medical & Allied Health (MBBS, B.Pharmacy, Nursing)',
      type: 'Non-IT Healthcare',
      exams: 'NEET-UG, EAPCET (BiPC)',
      steps: 'Verify official counselling schedules on NMC and state health university portals (Dr. NTR UHS / KNRUHS).',
      portalLabel: 'NEET UG (NTA)',
      portalUrl: 'https://neet.nta.nic.in',
    },
    {
      stream: 'Integrated Law (5-Year BA LLB / BBA LLB)',
      type: 'Law & Judiciary',
      exams: 'CLAT, AILET, AP LAWCET, TG LAWCET',
      steps: 'Pursue corporate law, litigation, or judicial services preparation right after Class 12.',
      portalLabel: 'Consortium of NLUs',
      portalUrl: 'https://consortiumofnlus.ac.in',
    },
    {
      stream: 'Chartered Accountancy (CA), CS & CMA',
      type: 'Commerce & Finance',
      exams: 'ICAI CA Foundation, ICSI CSEET, ICMAI CMA',
      steps: 'Register after Class 12 alongside B.Com for high-growth careers in auditing, taxation, and corporate finance.',
      portalLabel: 'ICAI Official Portal',
      portalUrl: 'https://www.icai.org',
    },
    {
      stream: 'National Defence Academy (NDA) & SSC CHSL',
      type: 'Defence & Central Govt',
      exams: 'UPSC NDA & NA, SSC CHSL (10+2)',
      steps: 'Join the Armed Forces as a commissioned officer via NDA or enter central ministries through SSC CHSL.',
      portalLabel: 'UPSC Official',
      portalUrl: 'https://upsc.gov.in',
    },
  ],
  Degree: [
    {
      stream: 'Software Development, Full-Stack & AI/Data Roles',
      type: 'IT Career',
      exams: 'GATE, TCS NQT, Company Placement Tests',
      steps: 'Build full-stack or data projects on GitHub, practice DSA, and earn cloud/NPTEL certifications for internships.',
      portalLabel: 'NPTEL / SWAYAM',
      portalUrl: 'https://swayam.gov.in',
    },
    {
      stream: 'Government, Railways & Public Sector Exams',
      type: 'Non-IT Career',
      exams: 'UPSC, TSPSC/APPSC, RRB CEN, SSC CGL, IBPS PO',
      steps: 'Follow official exam calendars, practice mock tests, and verify age/eligibility cut-off dates carefully.',
      portalLabel: 'SSC / RRB Portal',
      portalUrl: 'https://ssc.gov.in',
    },
    {
      stream: 'Higher Studies (M.Tech, MBA, MCA)',
      type: 'Post-Graduation',
      exams: 'GATE, CAT, AP ICET, TG ICET, CUET-PG',
      steps: 'Target accredited institutions and apply for post-matric or AICTE PG GATE/GPAT scholarships.',
      portalLabel: 'GATE Official',
      portalUrl: 'https://gate2026.iitg.ac.in',
    },
    {
      stream: 'Data Analytics, Cloud & Cybersecurity Certifications',
      type: 'Specialized Tech',
      exams: 'AWS, Microsoft Azure, Google Cloud, CompTIA',
      steps: 'Combine SQL, Python, and cloud fundamentals to qualify for Data Analyst, Cloud Engineer, or SOC Analyst roles.',
      portalLabel: 'FutureSkills Prime',
      portalUrl: 'https://www.futureskillsprime.in',
    },
    {
      stream: 'Teaching, Research & Lectureship (B.Ed / NET)',
      type: 'Education & Research',
      exams: 'UGC-NET, CSIR-NET, AP/TG EdCET',
      steps: 'Qualify for Junior Research Fellowship (JRF), Assistant Professor roles, or government school teaching posts.',
      portalLabel: 'UGC NET (NTA)',
      portalUrl: 'https://ugcnet.nta.ac.in',
    },
    {
      stream: 'Startup Incubation & Entrepreneurship',
      type: 'Business & Innovation',
      exams: 'Startup India Seed Fund, MSME Schemes',
      steps: 'Register your venture under DPIIT Startup India to access tax exemptions, mentorship, and seed grants.',
      portalLabel: 'Startup India',
      portalUrl: 'https://www.startupindia.gov.in',
    },
  ],
};

export default function CareerGuidance({ lang }) {
  const [stage, setStage] = useState('10th');
  const isTe = lang === 'Telugu';

  const stageLabels = {
    '10th': isTe ? '10వ తరగతి తర్వాత' : 'After 10th',
    Intermediate: isTe ? 'ఇంటర్మీడియట్ తర్వాత' : 'After Intermediate',
    Degree: isTe ? 'డిగ్రీ తర్వాత' : 'After Degree',
  };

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
            {stageLabels[lvl]}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {PATHWAYS[stage].map((item, idx) => (
          <div className="card" key={idx}>
            <span className="badge verified">{item.type}</span>
            <h3 style={{ margin: '0.6rem 0' }}>{item.stream}</h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '0.4rem' }}>
              <strong>{isTe ? 'ముఖ్య పరీక్షలు:' : 'Key Exams:'}</strong> {item.exams}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.8rem' }}>
              <strong>{isTe ? 'తదుపరి దశలు:' : 'Next Steps:'}</strong> {item.steps}
            </p>
            {item.portalUrl && (
              <a
                href={item.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
                style={{ display: 'inline-block', textDecoration: 'none', fontSize: '0.85rem' }}
              >
                {item.portalLabel} ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}