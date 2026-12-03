import { useState } from 'react';
import API from '../api';

export default function Auth({ setUser, setLang, setTab }) {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    identifier: '',
    email: '',
    phone: '',
    password: '',
    education_level: '10th',
    preferred_language: 'English',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister
        ? {
            full_name: form.full_name,
            email: form.email || null,
            phone: form.phone || null,
            password: form.password,
            education_level: form.education_level,
            preferred_language: form.preferred_language,
          }
        : { identifier: form.identifier, password: form.password };

      const res = await API.post(endpoint, payload);
      localStorage.setItem('vidyasetu_token', res.data.token);
      localStorage.setItem('vidyasetu_user', JSON.stringify(res.data.student));
      setUser(res.data.student);
      setLang(res.data.student.preferred_language || 'English');
      setTab('home');
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed.');
    }
  };

  return (
    <div className="card auth-box">
      <h2 style={{ marginBottom: '1rem' }}>
        {isRegister ? 'Create Student Account' : 'Student Login'}
      </h2>
      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>
        {isRegister ? (
          <>
            <div className="form-group">
              <label>Full Name *</label>
              <input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Education Level *</label>
              <select value={form.education_level} onChange={(e) => setForm({ ...form, education_level: e.target.value })}>
                <option value="10th">10th Standard</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Degree">Degree</option>
              </select>
            </div>
            <div className="form-group">
              <label>Preferred Language</label>
              <select value={form.preferred_language} onChange={(e) => setForm({ ...form, preferred_language: e.target.value })}>
                <option value="English">English</option>
                <option value="Telugu">Telugu (తెలుగు)</option>
              </select>
            </div>
          </>
        ) : (
          <div className="form-group">
            <label>Email or Phone *</label>
            <input required value={form.identifier} onChange={(e) => setForm({ ...form, identifier: e.target.value })} />
          </div>
        )}

        <div className="form-group">
          <label>Password (min 6 characters) *</label>
          <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>

        <button type="submit" className="primary-btn" style={{ width: '100%' }}>
          {isRegister ? 'Register' : 'Log in'}
        </button>
      </form>

      <p style={{ marginTop: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>
        {isRegister ? 'Already have an account? ' : "Don't have an account? "}
        <span
          style={{ color: 'var(--accent)', fontWeight: 'bold', cursor: 'pointer' }}
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
        >
          {isRegister ? 'Log in' : 'Register'}
        </span>
      </p>
    </div>
  );
}