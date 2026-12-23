import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState(null);
  const [adminError, setAdminError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin' || !token) return;
    api
      .adminUsers(token)
      .then(setAdminData)
      .catch((err) => setAdminError(err.message));
  }, [user, token]);

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  if (!user) return null;

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <div className="brand small">
          <span className="brand-mark">U</span>
          <strong>User Authentication System</strong>
        </div>
        <button className="ghost" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <main className="dashboard">
        <section className="card">
          <h2>Your profile</h2>
          <p className="muted">This data comes from the protected /api/auth/me route.</p>
          <dl className="info">
            <div>
              <dt>Name</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>
                <span className={`badge ${user.role}`}>{user.role}</span>
              </dd>
            </div>
            <div>
              <dt>Member since</dt>
              <dd>{formatDate(user.createdAt)}</dd>
            </div>
          </dl>
        </section>

        {user.role === 'admin' && (
          <section className="card">
            <h2>Admin area</h2>
            <p className="muted">Loaded from /api/admin/users, which only admins can open.</p>
            {adminError && <p className="alert error">{adminError}</p>}
            {!adminData && !adminError && <p className="muted">Loading users...</p>}
            {adminData && <p className="big-number">{adminData.count} registered users</p>}
          </section>
        )}
      </main>
    </div>
  );
}
