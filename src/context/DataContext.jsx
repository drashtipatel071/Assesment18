import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const initialUsers = [
  { id: 1, name: 'Drashti Patel', email: 'drashti.patel@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'System Admin', email: 'admin@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Jane Doe', email: 'jane.doe@example.com', role: 'User', status: 'Offline' }
];

const initialProducts = [
  { id: 'PROD-001', name: 'Wireless Noise-Canceling Headphones', price: 299.99, stock: 45, status: 'In Stock' },
  { id: 'PROD-002', name: 'Mechanical Keyboard RGB', price: 129.50, stock: 12, status: 'Low Stock' },
  { id: 'PROD-003', name: 'Ultra-wide Gaming Monitor', price: 899.00, stock: 0, status: 'Out of Stock' }
];

const initialOrders = [
  { id: 'ORD-9823', date: 'May 12, 2026', status: 'Delivered', total: 129.99, userId: '123' },
  { id: 'ORD-9824', date: 'Jun 02, 2026', status: 'Processing', total: 45.00, userId: '123' }
];

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('mockUsers');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('mockProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('mockOrders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  useEffect(() => {
    localStorage.setItem('mockUsers', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('mockProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mockOrders', JSON.stringify(orders));
  }, [orders]);

  const addUser = (user) => setUsers([...users, { ...user, id: Date.now() }]);
  const updateUser = (id, updatedUser) => setUsers(users.map(u => u.id === id ? updatedUser : u));
  const deleteUser = (id) => setUsers(users.filter(u => u.id !== id));

  const addProduct = (product) => setProducts([...products, { ...product, id: `PROD-${Date.now().toString().slice(-4)}` }]);
  const updateProduct = (id, updatedProduct) => setProducts(products.map(p => p.id === id ? updatedProduct : p));
  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

  return (
    <DataContext.Provider value={{
      users, addUser, updateUser, deleteUser,
      products, addProduct, updateProduct, deleteProduct,
      orders
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
