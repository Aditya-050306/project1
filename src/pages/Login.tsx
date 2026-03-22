import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      login(username);
      navigate('/');
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(rgba(255, 255, 255, 0.1) 0%, rgb(0, 0, 0) 100%)' }}>
      <div style={{ 
        width: '100%', maxWidth: '734px', background: 'var(--bg-color)', 
        borderRadius: '8px', padding: '72px', display: 'flex', flexDirection: 'column', alignItems: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '40px' }}>Log in to BeatSpire</h1>
        
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '324px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '8px' }}>Email or username</label>
            <input 
              type="text" 
              placeholder="Email or username" 
              value={username} onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '8px' }}>Password</label>
            <input 
              type="password" 
              placeholder="Password" 
              value={password} onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '16px', padding: '16px' }}>
            Log In
          </button>
        </form>

        <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #292929', margin: '32px 0' }} />
        
        <p style={{ color: 'var(--text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'white', fontWeight: 700, textDecoration: 'underline' }}>Sign up for BeatSpire</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
