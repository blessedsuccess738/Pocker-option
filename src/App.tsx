import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Signup } from './pages/Signup';
import { Connect } from './pages/Connect';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';
import { Deposit } from './pages/Deposit';
import { useUserStore } from './store';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const ConnectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isConnected } = useUserStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  if (!isConnected) {
    // Force redirect to connect page if not connected
    return <Navigate to="/connect" replace />;
  }
  
  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route 
          path="/connect" 
          element={
            <ProtectedRoute>
              <Connect />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <ConnectedRoute>
              <Dashboard />
            </ConnectedRoute>
          } 
        />
        <Route path="/admin" element={<Admin />} />
        <Route 
          path="/deposit" 
          element={
            <ConnectedRoute>
              <Deposit />
            </ConnectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
