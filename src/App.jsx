import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Customer Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import AuthCallback from './pages/AuthCallback';
import Account from './pages/Account';
import Orders from './pages/Orders';

// Admin Pages
import Dashboard from './admin/Dashboard';
import Products from './admin/Products';
import OrdersAdmin from './admin/Orders';

// Simple Route Guard to demo roles
function AdminRoute({ children }) {
  const { isAdmin } = useAuth();
  if (!isAdmin) {
    // If not admin, redirect to storefront
    return <Navigate to="/" replace />;
  }
  return <AdminLayout>{children}</AdminLayout>;
}

// Route Guard for Supabase-authenticated customers
function CustomerRoute({ children }) {
  const { isCustomer, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <MainLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-brand-gold border-t-brand-burgundy animate-spin" />
        </div>
      </MainLayout>
    );
  }

  if (!isCustomer) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <MainLayout>{children}</MainLayout>;
}

export default function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              {/* Customer Facing Storefront routes */}
              <Route
                path="/"
                element={
                  <MainLayout>
                    <Home />
                  </MainLayout>
                }
              />
              <Route
                path="/shop"
                element={
                  <MainLayout>
                    <Shop />
                  </MainLayout>
                }
              />
              <Route
                path="/product/:id"
                element={
                  <MainLayout>
                    <ProductDetail />
                  </MainLayout>
                }
              />
              <Route
                path="/cart"
                element={
                  <MainLayout>
                    <Cart />
                  </MainLayout>
                }
              />
              <Route
                path="/checkout"
                element={
                  <MainLayout>
                    <Checkout />
                  </MainLayout>
                }
              />
              <Route
                path="/order-success"
                element={
                  <MainLayout>
                    <OrderSuccess />
                  </MainLayout>
                }
              />
              <Route
                path="/login"
                element={
                  <MainLayout>
                    <Login />
                  </MainLayout>
                }
              />
              <Route
                path="/auth/callback"
                element={
                  <MainLayout>
                    <AuthCallback />
                  </MainLayout>
                }
              />
              <Route
                path="/account"
                element={
                  <CustomerRoute>
                    <Account />
                  </CustomerRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <CustomerRoute>
                    <Orders />
                  </CustomerRoute>
                }
              />

              {/* Admin Dashboard routes protected by role checks */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <Dashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/products"
                element={
                  <AdminRoute>
                    <Products />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <AdminRoute>
                    <OrdersAdmin />
                  </AdminRoute>
                }
              />

              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
