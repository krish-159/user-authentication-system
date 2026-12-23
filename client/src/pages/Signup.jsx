import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BrandPanel from '../components/BrandPanel';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await signup(form.name.trim(), form.email.trim(), form.password);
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
        title="Create your account in a minute."
        text="Sign up with a name, an email and a password. The password is hashed before it is saved and you land straight on your dashboard."
      />

      <section className="auth-panel">
        <div className="auth-form">
          <p className="eyebrow">Get started</p>
          <h1>Create your account</h1>
          <p className="sub">One email, one password, and you are in.</p>

          {error && <p className="alert error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nitin Patel"
                maxLength={60}
                required
              />
            </label>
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
                placeholder="6 to 72 characters"
                minLength={6}
                maxLength={72}
                required
              />
            </label>
            <button type="submit" disabled={busy}>
              {busy ? 'Creating account...' : 'Sign up'}
            </button>
          </form>

          <p className="switch">
            Already registered? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
