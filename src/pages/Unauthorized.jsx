import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="login-container fade-in">
      <div className="login-box glass">
        <div className="unauthorized-icon">🔒</div>
        <h2>Access Denied</h2>
        <p>You don't have the required permissions to view this page.</p>
        <Link to="/dashboard" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
