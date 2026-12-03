export default function Navbar({ lang, setLang, tab, setTab, user, handleLogout }) {
  const isTe = lang === 'Telugu';

  const navItems = [
    { id: 'home', label: isTe ? 'డాష్‌బోర్డ్' : 'Dashboard', icon: '🏠' },
    { id: 'scholarships', label: isTe ? 'స్కాలర్‌షిప్‌లు' : 'Scholarships', icon: '🎓' },
    { id: 'learning', label: isTe ? 'లెర్నింగ్ హబ్' : 'Learning Hub', icon: '📚' },
    { id: 'career', label: isTe ? 'కెరీర్ గైడెన్స్' : 'Career Guidance', icon: '🧭' },
    { id: 'community', label: isTe ? 'కమ్యూనిటీ' : 'Community', icon: '💬' },
    { id: 'ai', label: isTe ? 'AI అసిస్టెంట్' : 'AI Assistant', icon: '✨' },
  ];

  return (
    <nav className="navbar">
      <div className="brand" onClick={() => setTab('home')}>
        🌉 {isTe ? 'విద్యాసేతు' : 'VidyaSetu'}
      </div>

      <div className="nav-links">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-btn ${tab === item.id ? 'active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.icon} {item.label}
          </button>
        ))}
        {user?.role === 'admin' && (
          <button
            className={`nav-btn ${tab === 'admin' ? 'active' : ''}`}
            onClick={() => setTab('admin')}
          >
            🛡️ Admin
          </button>
        )}
      </div>

      <div className="nav-actions">
        <button
          className="lang-btn"
          onClick={() => setLang(lang === 'English' ? 'Telugu' : 'English')}
        >
          {lang === 'English' ? 'తెలుగు' : 'English'}
        </button>

        {user ? (
          <>
            <button className="nav-btn" onClick={() => setTab('profile')}>
              👤 {user.full_name.split(' ')[0]}
            </button>
            <button className="primary-btn" onClick={handleLogout}>
              {isTe ? 'లాగౌట్' : 'Log out'}
            </button>
          </>
        ) : (
          <button className="primary-btn" onClick={() => setTab('auth')}>
            {isTe ? 'లాగిన్' : 'Log in'}
          </button>
        )}
      </div>
    </nav>
  );
}