export default function Profile({ user }) {
  if (!user) return null;
  return (
    <div className="card auth-box">
      <h2>👤 Student Profile</h2>
      <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <p><strong>Full Name:</strong> {user.full_name}</p>
        <p><strong>Email:</strong> {user.email || 'Not provided'}</p>
        <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
        <p><strong>Education Level:</strong> {user.education_level}</p>
        <p><strong>Preferred Language:</strong> {user.preferred_language}</p>
        <p><strong>Account Role:</strong> {user.role}</p>
      </div>
    </div>
  );
}