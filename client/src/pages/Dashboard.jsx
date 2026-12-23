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
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

function initialsOf(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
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

  const initials = initialsOf(user.name);
  const firstName = user.name.split(' ')[0];

  return (
    <div>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-lockup">
            <span className="logo-mark">U</span>
            <span className="name">User Authentication System</span>
          </div>
          <div className="header-right">
            <div className="user-chip">
              <span className="avatar">{initials}</span>
              <span className="who">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </span>
            </div>
            <button className="ghost" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="dash">
        <div className="page-head">
          <h1>Welcome back, {firstName}</h1>
          <p>You are signed in with a JWT. Everything below comes from the protected /api/auth/me route.</p>
        </div>

        <section className="stats">
          <div className="stat">
            <div className="label">Role</div>
            <div className="value">{user.role}</div>
          </div>
          <div className="stat">
            <div className="label">Member since</div>
            <div className="value small">{formatDate(user.createdAt)}</div>
          </div>
          <div className="stat">
            <div className="label">Session</div>
            <div className="value small">JWT, expires in 1 hour</div>
          </div>
        </section>

        <div className={`grid ${user.role === 'admin' ? '' : 'one'}`}>
          <section className="card">
            <div className="card-head">
              <span className="avatar large">{initials}</span>
              <div>
                <h2>{user.name}</h2>
                <div className="role">{user.email}</div>
              </div>
            </div>
            <dl className="rows">
              <div className="row">
                <dt>Full name</dt>
                <dd>{user.name}</dd>
              </div>
              <div className="row">
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="row">
                <dt>Role</dt>
                <dd>
                  <span className={`badge ${user.role}`}>{user.role}</span>
                </dd>
              </div>
              <div className="row">
                <dt>Member since</dt>
                <dd>{formatDate(user.createdAt)}</dd>
              </div>
            </dl>
          </section>

          {user.role === 'admin' && (
            <section className="admin-panel">
              <div className="tag">Admin area</div>
              <h2>Registered users</h2>
              {adminError && <p className="alert error">{adminError}</p>}
              {!adminData && !adminError && <p className="loading">Loading users...</p>}
              {adminData && (
                <div className="count">
                  {adminData.count}
                  <span>users</span>
                </div>
              )}
              <p className="note">Loaded from /api/admin/users, a route only admins can open.</p>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
