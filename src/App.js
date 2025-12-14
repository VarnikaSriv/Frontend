import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';

function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
        <Link to="/">Sweets</Link>
        {user ? (
          <>
            <span style={{ marginLeft: 10 }}>
              Hello, {user.username} ({user.role})
            </span>
            <button style={{ marginLeft: 10 }} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link style={{ marginLeft: 10 }} to="/login">
              Login
            </Link>
            <Link style={{ marginLeft: 10 }} to="/register">
              Register
            </Link>
          </>
        )}
      </nav>
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
