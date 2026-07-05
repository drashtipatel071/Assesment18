import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="login-container">
          <div className="login-box glass fade-in" style={{ maxWidth: '600px', border: '1px solid rgba(239, 68, 68, 0.4)' }}>
            <div className="unauthorized-icon" style={{ filter: 'drop-shadow(0 0 30px rgba(239, 68, 68, 0.8))', color: 'var(--danger-color)', fontSize: '4rem', marginBottom: '20px' }}>
              ⚠️
            </div>
            <h2 style={{ color: 'var(--danger-color)' }}>System Failure Detected</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              A critical rendering exception was intercepted by the Error Boundary.
            </p>
            
            <details style={{ background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '12px', textAlign: 'left', marginBottom: '30px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <summary style={{ color: '#fca5a5', cursor: 'pointer', fontWeight: 'bold', outline: 'none' }}>
                View Technical Details
              </summary>
              <div style={{ marginTop: '15px', color: '#fca5a5', fontFamily: 'monospace', fontSize: '0.9rem', marginBottom: '10px', fontWeight: 'bold' }}>
                {this.state.error && this.state.error.toString()}
              </div>
              <div style={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '0.8rem', whiteSpace: 'pre-wrap', maxHeight: '200px', overflowY: 'auto' }}>
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </div>
            </details>

            <button 
              className="btn btn-primary"
              onClick={() => window.location.reload()}
              style={{ background: 'linear-gradient(135deg, #ef4444, #b91c1c)', boxShadow: '0 8px 25px rgba(239, 68, 68, 0.4)' }}
            >
              🔄 Reboot System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
