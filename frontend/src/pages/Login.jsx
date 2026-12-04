import { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage('Please enter your email and password.');
      return;
    }

    setMessage('Login screen is ready. Backend authentication will be connected next.');
  };

  return (
    <main className="login-page">
      <section className="login-brand-panel">
        <div className="brand-logo">
          <span className="brand-icon">✓</span>
          <span>SecureSphere</span>
        </div>

        <div className="brand-content">
          <p className="brand-eyebrow">ENTERPRISE ACCESS PLATFORM</p>
          <h1>
            Smart Access.
            <br />
            Complete Control.
          </h1>
          <p className="brand-description">
            One workspace for visitor access, company assets and laboratory
            compliance.
          </p>
        </div>

        <div className="shield-art" aria-hidden="true">
          <div className="shield-ring ring-one">
            <div className="shield-ring ring-two">
              <div className="shield-circle">
                <svg viewBox="0 0 120 140" role="img">
                  <path
                    d="M60 8 L105 28 V68 C105 99 85 119 60 132 C35 119 15 99 15 68 V28 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M37 70 L53 86 L84 54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">
          <p className="form-eyebrow">SECURE ACCESS PORTAL </p>
          <h2>Welcome back</h2>
          <p className="form-description">
            Sign in with your company account. Your assigned access determines
            which workspace opens.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address or Employee ID</label>
            <input
              id="email"
              type="text"
              placeholder="maya.chen@northstar.example"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-button"
                onClick={() =>
                  setMessage('Please contact your administrator to reset your password.')
                }
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="sign-in-button">
              Sign in
            </button>

            {message && <p className="login-message">{message}</p>}
          </form>

          <div className="prototype-note">
            <span className="note-lock">♙</span>
            Prototype account prefilled · No real credentials required
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;