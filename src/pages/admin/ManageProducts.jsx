import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';

const ManageProducts = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form state
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  
  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setName(product.name);
      setPrice(product.price);
      setStock(product.stock);
    } else {
      setEditingProduct(null);
      setName('');
      setPrice('');
      setStock('');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedPrice = parseFloat(price);
    const parsedStock = parseInt(stock, 10);
    
    // Auto-calculate status based on stock
    let status = 'In Stock';
    if (parsedStock === 0) status = 'Out of Stock';
    else if (parsedStock < 20) status = 'Low Stock';

    if (editingProduct) {
      updateProduct(editingProduct.id, { ...editingProduct, name, price: parsedPrice, stock: parsedStock, status });
    } else {
      addProduct({ name, price: parsedPrice, stock: parsedStock, status });
    }
    setIsModalOpen(false);
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'In Stock') return 'badge success';
    if (status === 'Low Stock') return 'badge warning';
    return 'badge'; // Out of stock gets a custom style or default
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Product Catalog</h1>
        <p>Admin panel to oversee inventory lifecycle and metadata.</p>
      </div>
      <div className="card glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.2rem', background: 'rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px' }}>📦</span> 
            Inventory Database
          </h3>
          <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 20px', borderRadius: '12px' }} onClick={() => openModal()}>
            + Add Asset
          </button>
        </div>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU Tracker</th>
                <th>Asset Designation</th>
                <th>Market Value</th>
                <th>Volume</th>
                <th>Lifecycle Status</th>
                <th>Management</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => (
                <tr key={product.id} className={`stagger-${(idx % 5) + 1}`}>
                  <td style={{ color: 'var(--text-muted)', fontFamily: 'monospace' }}>{product.id}</td>
                  <td style={{ fontWeight: 600 }}>{product.name}</td>
                  <td style={{ color: '#34d399' }}>${Number(product.price).toFixed(2)}</td>
                  <td>{product.stock} units</td>
                  <td>
                    <span className={getStatusBadgeClass(product.status)} style={product.status === 'Out of Stock' ? { background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', borderColor: 'rgba(239, 68, 68, 0.3)' } : {}}>
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => openModal(product)} 
                      style={{ color: '#818cf8', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', cursor: 'pointer', fontWeight: 600, marginRight: '10px' }}
                    >
                      Update
                    </button>
                    <button 
                      onClick={() => deleteProduct(product.id)} 
                      style={{ color: '#fca5a5', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Archive
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No assets in inventory.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingProduct ? 'Modify Asset' : 'Ingest New Asset'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Asset Designation (Name)</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label>Market Value ($)</label>
              <input type="number" step="0.01" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Stock Volume</label>
              <input type="number" className="form-control" value={stock} onChange={(e) => setStock(e.target.value)} required />
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => setIsModalOpen(false)}>Abort</button>
            <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>{editingProduct ? 'Commit Changes' : 'Ingest Asset'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageProducts;
