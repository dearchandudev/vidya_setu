import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Scholarships from './pages/Scholarships';
import LearningHub from './pages/LearningHub';
import CareerGuidance from './pages/CareerGuidance';
import Community from './pages/Community';
import StudyAssistant from './pages/StudyAssistant';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import './App.css';

export default function App() {
  const [lang, setLang] = useState('English');
  const [tab, setTab] = useState('home');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('vidyasetu_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('vidyasetu_token');
    localStorage.removeItem('vidyasetu_user');
    setUser(null);
    setTab('home');
  };

  return (
    <div>
      <Navbar
        lang={lang}
        setLang={setLang}
        tab={tab}
        setTab={setTab}
        user={user}
        handleLogout={handleLogout}
      />

      <main className="container">
        {tab === 'home' && <Dashboard lang={lang} user={user} setTab={setTab} />}
        {tab === 'scholarships' && <Scholarships lang={lang} />}
        {tab === 'learning' && <LearningHub lang={lang} />}
        {tab === 'career' && <CareerGuidance lang={lang} />}
        {tab === 'community' && <Community user={user} setTab={setTab} />}
        {tab === 'ai' && <StudyAssistant lang={lang} />}
        {tab === 'admin' && <AdminDashboard user={user} />}
        {tab === 'profile' && <Profile user={user} />}
        {tab === 'auth' && <Auth setUser={setUser} setLang={setLang} setTab={setTab} />}
      </main>

      <footer>
        VidyaSetu v1.1 (PostgreSQL Edition) · Official Sources: scholarships.gov.in · diksha.gov.in · education.gov.in
      </footer>
    </div>
  );
}