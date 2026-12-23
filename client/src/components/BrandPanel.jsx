export default function BrandPanel({ title, text }) {
  return (
    <aside className="brand-panel">
      <div className="brand-lockup">
        <span className="logo-mark">U</span>
        <span>User Authentication System</span>
      </div>

      <div className="brand-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        <ul className="brand-points">
          <li>
            <span className="dot">✓</span> Passwords hashed with bcrypt
          </li>
          <li>
            <span className="dot">✓</span> Sessions handled with JWT
          </li>
          <li>
            <span className="dot">✓</span> Dashboard behind a protected route
          </li>
        </ul>
      </div>

      <div className="brand-foot">React · Express · MongoDB</div>
    </aside>
  );
}
