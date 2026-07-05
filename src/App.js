import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './routes/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import './App.css';

// Lazy loaded pages for Code Splitting
const Login = React.lazy(() => import('./pages/Login'));
const Unauthorized = React.lazy(() => import('./pages/Unauthorized'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const ManageUsers = React.lazy(() => import('./pages/admin/ManageUsers'));
const ManageProducts = React.lazy(() => import('./pages/admin/ManageProducts'));
const Profile = React.lazy(() => import('./pages/user/Profile'));
const Orders = React.lazy(() => import('./pages/user/Orders'));

const LoadingFallback = () => (
  <div className="loader-container">
    <div className="spinner"></div>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <DataProvider>
          <Router>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Protected Routes inside Layout */}
              <Route path="/" element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                  <Route index element={<Navigate to="/dashboard" replace />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  
                  {/* Admin Only Routes */}
                  <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
                    <Route path="admin/users" element={<ManageUsers />} />
                    <Route path="admin/products" element={<ManageProducts />} />
                  </Route>

                  {/* User & Admin Routes */}
                  <Route element={<ProtectedRoute allowedRoles={['User', 'Admin']} />}>
                    <Route path="user/profile" element={<Profile />} />
                    <Route path="user/orders" element={<Orders />} />
                  </Route>
                </Route>
              </Route>

              {/* Catch-all for unknown routes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Router>
        </DataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
