import { useState, useEffect } from 'react';
import { useAuth } from '../../auth/AuthContext';
import Modal from '../../components/Modal';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(`${user?.name?.toLowerCase().replace(' ', '.')}@nexuscore.dev`);
  
  // Toggles state
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [dataSharing, setDataSharing] = useState(true);

  // Progress ring logic
  const [progress, setProgress] = useState(0);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    // Animate progress ring on load
    const timer = setTimeout(() => setProgress(85), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Profile update simulated for ${name}.`);
    setIsModalOpen(false);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Identity Profile</h1>
        <p>Manage your personal credentials, security, and preferences.</p>
      </div>

      <div className="card glass stagger-1">
        
        {/* Tab Navigation */}
        <div className="tabs-header">
          <button className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>General</button>
          <button className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>Security & Privacy</button>
          <button className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
        </div>

        {/* Tab 1: General */}
        {activeTab === 'general' && (
          <div className="tab-content">
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', marginBottom: '30px' }}>
              {/* Progress Ring */}
              <div className="progress-ring-container">
                <svg width="120" height="120">
                  <circle stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" r={radius} cx="60" cy="60" />
                  <circle 
                    className="progress-ring-circle" 
                    stroke="var(--primary-color)" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                    fill="transparent" 
                    r={radius} cx="60" cy="60" 
                    style={{ strokeDasharray: circumference, strokeDashoffset }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  {progress}%
                </div>
              </div>
              <div>
                <h3 style={{ margin: '0 0 8px 0' }}>Profile Completion</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>Add your phone number and secondary email to reach 100%.</p>
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-label">Identity Name</div>
              <div className="profile-value">{user?.name}</div>
              
              <div className="profile-label">Primary Email</div>
              <div className="profile-value" style={{ fontFamily: 'monospace', color: '#818cf8' }}>{email}</div>
              
              <div className="profile-label">Access Level</div>
              <div className="profile-value">
                <span className={user?.role === 'Admin' ? 'badge warning' : 'badge success'}>{user?.role}</span>
              </div>
            </div>

            <div style={{ marginTop: '40px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <button className="btn btn-primary" style={{ width: 'auto', padding: '12px 24px' }} onClick={() => setIsModalOpen(true)}>
                Modify Credentials
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Security */}
        {activeTab === 'security' && (
          <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>Two-Factor Authentication (2FA)</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Secure your account with an additional verification step.</p>
              </div>
              <div className={`toggle-switch ${twoFactor ? 'on' : ''}`} onClick={() => setTwoFactor(!twoFactor)}>
                <div className="toggle-thumb"></div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>Data Sharing & Analytics</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Allow us to collect anonymous usage data to improve NexusCore.</p>
              </div>
              <div className={`toggle-switch ${dataSharing ? 'on' : ''}`} onClick={() => setDataSharing(!dataSharing)}>
                <div className="toggle-thumb"></div>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <button className="btn btn-secondary" style={{ width: 'auto', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
                Revoke All Active Sessions
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Notifications */}
        {activeTab === 'notifications' && (
          <div className="tab-content">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>Email Notifications</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Receive daily digests and critical alerts.</p>
              </div>
              <div className={`toggle-switch ${emailNotifs ? 'on' : ''}`} onClick={() => setEmailNotifs(!emailNotifs)}>
                <div className="toggle-thumb"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Modify Credentials">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Identity Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Primary Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => setIsModalOpen(false)}>Abort</button>
            <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Commit Changes</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
