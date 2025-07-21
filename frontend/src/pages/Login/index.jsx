import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './styles.scss';
import { API_URL } from '../../main';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const { isLoggedIn, login, logout } = useAuth();
  const navigate = useNavigate();


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setLoading(true);
    try {
      const body = new URLSearchParams();
      body.append('email', form.email);
      body.append('password', form.password);

      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) {
        throw new Error('Login failed');
      }
          const data = await response.json();
    login(data.access_token, data.refresh_token);
    setStatus('Login successful!');
    navigate('/admin');
  } catch (error) {
      setStatus('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setForm({ email: '', password: '' });
    setStatus('');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {!isLoggedIn ? (
          <>
            <h2 className="login-title">Se connecter</h2>
            <form className="login-form" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="login-input"
                required
                autoComplete="username"
              />
              <div className="login-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="login-input"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
            {status && <div className="login-status">{status}</div>}
          </>
        ) : (
          <div className="login-success-block">
            <div className="login-success-icon">✅</div>
            <div className="login-success-text">You are logged in!</div>
            <button className="login-btn" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;