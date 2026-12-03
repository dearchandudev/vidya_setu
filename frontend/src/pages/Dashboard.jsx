import { useState, useEffect } from 'react';
import API from '../api';

export default function Dashboard({ lang, user, setTab }) {
  const [announcements, setAnnouncements] = useState([]);
  const isTe = lang === 'Telugu';

  useEffect(() => {
    API.get('/announcements').then((res) => setAnnouncements(res.data)).catch(console.error);
  }, []);

  const modules = [
    {
      id: 'scholarships',
      icon: '🎓',
      title: isTe ? 'స్కాలర్‌షిప్ ఫైండర్' : 'Scholarship Finder',
      desc: isTe ? 'అర్హత ఆధారంగా స్కాలర్‌షిప్‌లు వెతకండి.' : 'Search verified scholarships by education level & region.',
      tag: 'Active',
    },
    {
      id: 'learning',
      icon: '📚',
      title: isTe ? 'ఉచిత లెర్నింగ్ హబ్' : 'Free Learning Hub',
      desc: isTe ? 'తెలుగు & ఇంగ్లీష్ నోట్స్, వీడియోలు మరియు కోర్సులు.' : 'Organized notes, PDFs, videos & DIKSHA/NPTEL links.',
      tag: 'Active',
    },
    {
      id: 'career',
      icon: '🧭',
      title: isTe ? 'కెరీర్ గైడెన్స్' : 'Career Guidance',
      desc: isTe ? '10వ తరగతి, ఇంటర్, డిగ్రీ తర్వాత కెరీర్ మార్గాలు.' : 'IT & Non-IT pathways after 10th, Inter & Degree.',
      tag: 'Active',
    },
    {
      id: 'community',
      icon: '💬',
      title: isTe ? 'స్టూడెంట్ కమ్యూనిటీ' : 'Student Community',
      desc: isTe ? 'సందేహాలు అడగండి మరియు తోటి విద్యార్థులతో చర్చించండి.' : 'Ask study, exam & scholarship questions safely.',
      tag: 'Active',
    },
    {
      id: 'ai',
      icon: '✨',
      title: isTe ? 'AI స్టడీ అసిస్టెంట్' : 'AI Study Assistant',
      desc: isTe ? 'తెలుగు & ఇంగ్లీష్‌లో తక్షణ రివిజన్ సమ్మరీలు.' : 'Quick topic explanations & revision summaries.',
      tag: 'Preview',
    },
    {
      id: 'admin',
      icon: '🛡️',
      title: isTe ? 'అడ్మిన్ డాష్‌బోర్డ్' : 'Admin Dashboard',
      desc: isTe ? 'స్కాలర్‌షిప్‌లు, వనరులు మరియు ప్రకటనల నిర్వహణ.' : 'Manage scholarships, resources & content review.',
      tag: 'Admin',
    },
  ];

  return (
    <div>
      <section className="hero">
        {user ? (
          <>
            <span className="badge verified" style={{ marginBottom: '0.6rem' }}>
              {user.education_level} Student · {user.preferred_language}
            </span>
            <h1>
              {isTe ? `స్వాగతం, ${user.full_name}!` : `Welcome back, ${user.full_name}!`}
            </h1>
            <p>
              {isTe
                ? 'మీ చదువు స్థాయికి తగిన స్కాలర్‌షిప్‌లు, స్టడీ మెటీరియల్ మరియు కెరీర్ గైడెన్స్ ఇక్కడ ఉన్నాయి.'
                : 'Explore scholarships, learning resources, and career pathways tailored to your education level.'}
            </p>
          </>
        ) : (
          <>
            <h1>
              {isTe
                ? 'మీ చదువు నుండి అవకాశాల వరకు ఒక వారధి'
                : 'A bridge from your studies to your opportunities'}
            </h1>
            <p>
              {isTe
                ? 'తెలుగు మరియు ఇంగ్లీష్‌లో స్కాలర్‌షిప్‌లు, ఉచిత స్టడీ మెటీరియల్ మరియు కెరీర్ గైడెన్స్ పొందండి.'
                : 'Discover verified scholarships, free learning resources, and career guidance in Telugu and English.'}
            </p>
            <button className="gold-btn" onClick={() => setTab('auth')}>
              {isTe ? 'ఉచిత ఖాతా తెరవండి' : 'Create Free Account'}
            </button>
          </>
        )}
      </section>

      <h2 style={{ marginBottom: '1rem' }}>
        {isTe ? '🚀 ప్లాట్‌ఫారమ్ మాడ్యూల్స్' : '🚀 Explore VidyaSetu Modules'}
      </h2>
      <div className="grid-3">
        {modules.map((m) => (
          <div className="card clickable" key={m.id} onClick={() => setTab(m.id)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.8rem' }}>{m.icon}</span>
              <span className="badge">{m.tag}</span>
            </div>
            <h3 style={{ margin: '0.6rem 0 0.3rem' }}>{m.title}</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{m.desc}</p>
          </div>
        ))}
      </div>

      <h2 style={{ margin: '2rem 0 1rem' }}>
        📢 {isTe ? 'ముఖ్య ప్రకటనలు' : 'Important Announcements'}
      </h2>
      <div className="grid-2">
        {announcements.map((a) => (
          <div className="card" key={a.announcement_id} style={{ borderLeft: '4px solid var(--accent)' }}>
            <h4>{a.title}</h4>
            <p style={{ color: 'var(--muted)', marginTop: '0.3rem' }}>{a.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}