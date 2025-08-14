import React from 'react';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import CategoriesAdmin from './pages/admin/CategoriesAdmin';
import SubcategoriesAdmin from './pages/admin/SubcategoriesAdmin';
import ProductsAdmin from './pages/admin/ProductsAdmin';
import QRCodeAdmin from './pages/admin/QRCodeAdmin';
import { useAuth } from './context/AuthContext';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const AppRoutes: React.FC = () => {

  return (
    <>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryId" element={<ProductsPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        
        {/* Redirect /admin to /admin/categories */}
        <Route path="/admin" element={<Navigate to="/admin/categories" replace />} />
        
        {/* Protected Admin Routes */}
        <Route path="/admin/categories" element={
          <ProtectedRoute>
            <CategoriesAdmin />
          </ProtectedRoute>
        } />
        <Route path="/admin/subcategories" element={
          <ProtectedRoute>
            <SubcategoriesAdmin />
          </ProtectedRoute>
        } />
        <Route path="/admin/products" element={
          <ProtectedRoute>
            <ProductsAdmin />
          </ProtectedRoute>
        } />
        <Route path="/admin/qrcode" element={
          <ProtectedRoute>
            <QRCodeAdmin />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <AppRoutes />
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;