import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BrandPanel from '../components/BrandPanel';

export default function Login() {
  const { login, token, sessionMessage, setSessionMessage } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (token) navigate('/dashboard', { replace: true });
  }, [token, navigate]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSessionMessage('');
    setBusy(true);
    try {
      await login(form.email.trim(), form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <BrandPanel
        title="Sign in and pick up where you left off."
        text="Your password is checked against a bcrypt hash, and the session runs on a JWT that expires after one hour."
      />

      <section className="auth-panel">
        <div className="auth-form">
          <p className="eyebrow">Sign in</p>
          <h1>Welcome back</h1>
          <p className="sub">Use the email and password you registered with.</p>

          {(error || sessionMessage) && <p className="alert error">{error || sessionMessage}</p>}

          <form onSubmit={handleSubmit}>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                maxLength={120}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Your password"
                maxLength={72}
                required
              />
            </label>
            <button type="submit" disabled={busy}>
              {busy ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <p className="switch">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
