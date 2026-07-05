import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  const createMockToken = (role, name) => {
    const payload = {
      sub: Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: name,
      role: role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24)
    };
    const base64Payload = btoa(JSON.stringify(payload))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${base64Payload}.MockSignatureForDemoOnly`;
  };

  const handleLogin = (role, name) => {
    const token = createMockToken(role, name);
    login(token);
    navigate('/dashboard');
  };

  return (
    <div className="login-container fade-in">
      <div className="login-box glass">
        <div className="login-logo"></div>
        <h2>Welcome to NexusCore</h2>
        <p>Authenticate to securely access your workspace</p>
        
        <div className="btn-group">
          <button className="btn btn-secondary stagger-1" onClick={() => handleLogin('User', 'Alex Johnson')}>
            <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>👤</span> Continue as User
          </button>
          
          <button className="btn btn-primary stagger-2" onClick={() => handleLogin('Admin', 'Sarah Connor')}>
            <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>🔐</span> Continue as Admin
          </button>
        </div>
        
        <div style={{ marginTop: '40px', fontSize: '0.85rem', color: 'var(--text-muted)' }} className="stagger-3">
          Protected by enterprise-grade simulated security.
        </div>
      </div>
    </div>
  );
};

export default Login;
