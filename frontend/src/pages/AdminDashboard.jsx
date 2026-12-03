export default function AdminDashboard({ user }) {
  return (
    <div>
      <div className="page-header">
        <h2>🛡️ Admin Dashboard</h2>
        <p style={{ color: 'var(--muted)' }}>
          Manage scholarships, learning resources, announcements, and community moderation.
        </p>
      </div>

      <div className="grid-3">
        <div className="card">
          <h3>🎓 Scholarships</h3>
          <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0.4rem 0' }}>Verified</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Add, edit, or deactivate scholarship listings.</p>
        </div>
        <div className="card">
          <h3>📚 Learning Hub</h3>
          <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0.4rem 0' }}>Bilingual</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Review and publish Telugu & English study materials.</p>
        </div>
        <div className="card">
          <h3>🚩 Community Reports</h3>
          <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0.4rem 0' }}>0 Pending</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Moderate flagged student questions and replies.</p>
        </div>
      </div>

      {user?.role !== 'admin' && (
        <div className="card" style={{ marginTop: '1.5rem', borderLeft: '4px solid var(--gold)' }}>
          <strong>Role Access Note:</strong> You are currently signed in as a{' '}
          <code>{user ? user.role : 'guest'}</code>. Update a user's <code>role</code> to{' '}
          <code>'admin'</code> in PostgreSQL to enable write permissions.
        </div>
      )}
    </div>
  );
}