import React, { useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { useData } from '../../context/DataContext';

const Orders = () => {
  const { user } = useAuth();
  const { orders } = useData();
  const [filter, setFilter] = useState('All');
  const [expandedRows, setExpandedRows] = useState({});
  const [loadingInvoice, setLoadingInvoice] = useState(null);

  const userOrders = orders.filter(order => order.userId === '123');
  const filteredOrders = filter === 'All' ? userOrders : userOrders.filter(order => order.status === filter);

  const toggleRow = (id) => {
    setExpandedRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const downloadInvoice = (e, id) => {
    e.stopPropagation(); // prevent row expansion
    setLoadingInvoice(id);
    setTimeout(() => {
      setLoadingInvoice(null);
      alert(`Invoice for Order #${id} downloaded successfully.`);
    }, 1500);
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'Delivered') return 'badge success';
    if (status === 'Processing') return 'badge warning';
    return 'badge'; 
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Transaction Ledger</h1>
        <p>Advanced tracking and analytics for your recent orders.</p>
      </div>

      <div className="card glass stagger-1">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h3 style={{ margin: 0 }}>Fulfillment Records</h3>
          
          {/* Animated Filter Pills */}
          <div className="filter-pills">
            {['All', 'Processing', 'Delivered', 'Cancelled'].map(status => (
              <div 
                key={status}
                className={`filter-pill ${filter === status ? 'active' : ''}`}
                onClick={() => setFilter(status)}
              >
                {status}
              </div>
            ))}
          </div>
        </div>
        
        <div className="data-table-container">
          <table className="data-table" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Timestamp</th>
                <th>Fulfillment Status</th>
                <th>Total Value</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, idx) => (
                <React.Fragment key={order.id}>
                  {/* Main Row */}
                  <tr 
                    className={`stagger-${(idx % 5) + 1}`} 
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleRow(order.id)}
                  >
                    <td style={{ fontWeight: 600, fontFamily: 'monospace', color: '#818cf8' }}>
                      <span style={{ display: 'inline-block', width: '20px', transition: 'transform 0.3s', transform: expandedRows[order.id] ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                        ▶
                      </span> 
                      #{order.id}
                    </td>
                    <td>{order.date}</td>
                    <td><span className={getStatusBadgeClass(order.status)}>{order.status}</span></td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>${Number(order.total).toFixed(2)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={(e) => downloadInvoice(e, order.id)}
                        disabled={loadingInvoice === order.id}
                        style={{ 
                          color: '#fff', 
                          background: 'rgba(99, 102, 241, 0.2)', 
                          border: '1px solid rgba(99, 102, 241, 0.4)', 
                          cursor: loadingInvoice === order.id ? 'wait' : 'pointer',
                          fontWeight: 600 
                        }}
                      >
                        {loadingInvoice === order.id ? 'Generating...' : '📄 Invoice'}
                      </button>
                    </td>
                  </tr>
                  
                  {/* Accordion Expanded Row */}
                  <tr>
                    <td colSpan="5" style={{ padding: 0, border: 'none' }}>
                      <div className={`accordion-content ${expandedRows[order.id] ? 'expanded' : ''}`}>
                        <div className="accordion-inner">
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                              <h4 style={{ margin: '0 0 10px 0', color: '#cbd5e1' }}>Order Items</h4>
                              <ul style={{ listStyle: 'none', margin: 0, padding: 0, color: '#94a3b8' }}>
                                <li style={{ marginBottom: '8px' }}>• Advanced Neural Processor x 1</li>
                                <li style={{ marginBottom: '8px' }}>• Quantum Storage Unit x 2</li>
                                <li>• Sub-ether Relays x 4</li>
                              </ul>
                            </div>
                            <div>
                               <h4 style={{ margin: '0 0 10px 0', color: '#cbd5e1' }}>Tracking Timeline</h4>
                               <div style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '15px', position: 'relative' }}>
                                  <div style={{ position: 'relative', marginBottom: '10px' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '2px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success-color)' }}></div>
                                    <div style={{ color: '#fff', fontSize: '0.9rem' }}>Order Placed</div>
                                  </div>
                                  <div style={{ position: 'relative', marginBottom: '10px' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '2px', width: '10px', height: '10px', borderRadius: '50%', background: order.status === 'Processing' ? 'var(--primary-color)' : 'var(--success-color)' }}></div>
                                    <div style={{ color: '#fff', fontSize: '0.9rem' }}>Payment Confirmed</div>
                                  </div>
                                  {order.status === 'Delivered' && (
                                    <div style={{ position: 'relative' }}>
                                      <div style={{ position: 'absolute', left: '-21px', top: '2px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success-color)' }}></div>
                                      <div style={{ color: '#fff', fontSize: '0.9rem' }}>Package Delivered</div>
                                    </div>
                                  )}
                               </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No transactions found matching this criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
