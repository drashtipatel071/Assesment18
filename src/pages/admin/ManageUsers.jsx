import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';

const ManageUsers = () => {
  const { users, addUser, updateUser, deleteUser } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('User');
  const [status, setStatus] = useState('Active');

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setName(user.name);
      setEmail(user.email);
      setRole(user.role);
      setStatus(user.status);
    } else {
      setEditingUser(null);
      setName('');
      setEmail('');
      setRole('User');
      setStatus('Active');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser.id, { ...editingUser, name, email, role, status });
    } else {
      addUser({ name, email, role, status });
    }
    setIsModalOpen(false);
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'Active') return 'badge success';
    if (status === 'Offline') return 'badge';
    return 'badge warning';
  };

  const getRoleBadgeClass = (role) => {
    if (role === 'Admin') return 'badge warning';
    return 'badge success';
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>User Management</h1>
        <p>Admin panel to add, edit, or revoke user access seamlessly.</p>
      </div>
      
      <div className="card glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.2rem', background: 'rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px' }}>👥</span> 
            Active Personnel
          </h3>
          <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 20px', borderRadius: '12px' }} onClick={() => openModal()}>
            + Add New User
          </button>
        </div>
        
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Identity</th>
                <th>Contact Email</th>
                <th>Access Level</th>
                <th>Current Status</th>
                <th>Management</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr key={user.id} className={`stagger-${(idx % 5) + 1}`}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>
                      {user.name.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 600 }}>{user.name}</span>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{user.email}</td>
                  <td><span className={getRoleBadgeClass(user.role)}>{user.role}</span></td>
                  <td><span className={getStatusBadgeClass(user.status)}>{user.status}</span></td>
                  <td>
                    <button 
                      onClick={() => openModal(user)} 
                      style={{ color: '#818cf8', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', cursor: 'pointer', fontWeight: 600, marginRight: '10px' }}
                    >
                      Configure
                    </button>
                    <button 
                      onClick={() => deleteUser(user.id)} 
                      style={{ color: '#fca5a5', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Revoke
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No personnel records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingUser ? 'Configure Identity' : 'Provision New Identity'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Jane Doe" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="name@company.com" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label>Authorization Role</label>
              <select className="form-control" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="User">Standard User</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>
            <div className="form-group">
              <label>System Status</label>
              <select className="form-control" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Active">Active</option>
                <option value="Offline">Offline</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => setIsModalOpen(false)}>Abort</button>
            <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>{editingUser ? 'Save Configuration' : 'Provision Identity'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageUsers;
