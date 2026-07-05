import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { usePermissions } from '../auth/usePermissions';
import Modal from '../components/Modal';

const Dashboard = () => {
  const { user } = useAuth();
  const permissions = usePermissions();
  const navigate = useNavigate();

  // Timeline State
  const [timeline, setTimeline] = useState([
    { id: 1, title: 'Login Authenticated', time: 'Just now', type: 'info', desc: 'IP: 192.168.1.1' },
    { id: 2, title: 'System Sync Completed', time: '2 hours ago', type: 'success', desc: 'Automated' },
    { id: 3, title: 'Permissions Updated', time: 'Yesterday', type: 'warning', desc: 'Admin Action' }
  ]);

  // Modals State
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportProgress, setReportProgress] = useState(0);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("Simulated UI Crash");
  }

  // Generate Report Logic
  const handleGenerateReport = () => {
    setReportModalOpen(true);
    setReportProgress(0);
    
    // Simulate generation progress
    let prog = 0;
    const interval = setInterval(() => {
      prog += 10;
      setReportProgress(prog);
      if (prog >= 100) {
        clearInterval(interval);
        
        // Trigger CSV Download
        const csvContent = "Date,Volume,ActiveUsers\n2026-07-01,4000,120\n2026-07-02,7000,210\n2026-07-03,4500,150\n2026-07-04,9000,320";
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'nexuscore_throughput_report.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        
        // Add to timeline
        addTimelineEvent('Report Generated', 'Just now', 'success', 'Downloaded CSV');
        
        setTimeout(() => setReportModalOpen(false), 800);
      }
    }, 150);
  };

  // Invite User Logic
  const handleInviteSubmit = (e) => {
    e.preventDefault();
    setInviteModalOpen(false);
    addTimelineEvent('User Invited', 'Just now', 'info', `Sent to ${inviteEmail}`);
    setInviteEmail('');
    alert(`Invitation successfully sent to ${inviteEmail}`);
  };

  const addTimelineEvent = (title, time, type, desc) => {
    const newEvent = { id: Date.now(), title, time, type, desc, isNew: true };
    setTimeline(prev => [newEvent, ...prev]);
  };

  // SVG Chart Data
  const svgWidth = 600;
  const svgHeight = 200;
  const chartNodes = [
    { label: 'Mon', cx: 0, cy: 120, val: 40 },
    { label: 'Tue', cx: 100, cy: 60, val: 70 },
    { label: 'Wed', cx: 200, cy: 110, val: 45 },
    { label: 'Thu', cx: 300, cy: 20, val: 90 },
    { label: 'Fri', cx: 400, cy: 70, val: 65 },
    { label: 'Sat', cx: 500, cy: 30, val: 85 },
    { label: 'Sun', cx: 600, cy: 100, val: 50 },
  ];
  const chartPathD = `M0,120 C50,120 50,60 100,60 C150,60 150,110 200,110 C250,110 250,20 300,20 C350,20 350,70 400,70 C450,70 450,30 500,30 C550,30 550,100 600,100 L600,200 L0,200 Z`;

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Command Center</h1>
        <p>Real-time analytics and system activity for {user?.name}.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '30px' }}>
        
        {/* Widget 1: Hyper-Advanced SVG Area Chart */}
        <div className="card glass stagger-1" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>System Throughput</h3>
            <span className="badge success">Live</span>
          </div>
          
          <div className="svg-chart-wrapper">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <defs>
                <linearGradient id="gradient-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(99, 102, 241, 0.4)" />
                  <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                </linearGradient>
              </defs>
              <path className="svg-chart-path" d={chartPathD} />
              
              {chartNodes.map((node, i) => (
                <g key={i}>
                  <circle className="svg-chart-node" cx={node.cx} cy={node.cy} />
                  <text x={node.cx} y={svgHeight + 20} fill="var(--text-muted)" fontSize="12" textAnchor="middle">{node.label}</text>
                  {/* Tooltip implementation via SVG text element revealing on hover via adjacent sibling selector or simple React state. 
                      For simplicity, relying on the visual impact of the glowing node. */}
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Widget 2: Functional Quick Actions */}
        <div className="card glass stagger-2" style={{ marginBottom: 0 }}>
          <h3 style={{ margin: 0, marginBottom: '20px' }}>Quick Actions</h3>
          
          <div className="quick-action-grid">
            <div className="quick-action-card" onClick={handleGenerateReport}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📄</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Generate Report</div>
            </div>
            
            {permissions.canManageUsers && (
              <div className="quick-action-card" onClick={() => setInviteModalOpen(true)}>
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>👤+</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Invite User</div>
              </div>
            )}
            
            <div className="quick-action-card" onClick={() => setShouldCrash(true)}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>💥</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--danger-color)' }}>Test Crash</div>
            </div>
          </div>
        </div>

        {/* Widget 3: Dynamic Activity Timeline */}
        <div className="card glass stagger-3" style={{ marginBottom: 0, maxHeight: '400px', overflowY: 'auto' }}>
          <h3 style={{ margin: 0, marginBottom: '20px' }}>Recent Activity</h3>
          
          <div className="timeline">
            {timeline.map(item => (
              <div key={item.id} className={`timeline-item ${item.isNew ? 'new-event' : ''}`}>
                <div className="timeline-dot" style={{ 
                  background: item.type === 'success' ? 'var(--success-color)' : item.type === 'warning' ? 'var(--warning-color)' : 'var(--primary-color)',
                  boxShadow: `0 0 10px var(--${item.type === 'info' ? 'primary' : item.type}-color)`
                }}></div>
                <div style={{ fontWeight: 600 }}>{item.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.time} • {item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <Modal isOpen={reportModalOpen} onClose={() => setReportModalOpen(false)} title="Generating Report">
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px', animation: reportProgress < 100 ? 'pulse-glow 2s infinite' : 'none' }}>📊</div>
          <h3 style={{ color: '#fff' }}>Compiling Throughput Data</h3>
          <p style={{ color: 'var(--text-muted)' }}>Retrieving nodes and aggregating metrics...</p>
          
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${reportProgress}%` }}></div>
          </div>
          <div style={{ marginTop: '10px', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            {reportProgress}%
          </div>
        </div>
      </Modal>

      {/* Invite User Modal */}
      <Modal isOpen={inviteModalOpen} onClose={() => setInviteModalOpen(false)} title="Invite System User">
        <form onSubmit={handleInviteSubmit}>
          <div className="form-group">
            <label>User Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="operator@nexuscore.dev"
              required 
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => setInviteModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Send Invite Link</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Dashboard;
