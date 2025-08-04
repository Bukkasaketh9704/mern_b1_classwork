import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { Home } from './pages/Home';
import { Boards } from './pages/Boards';
import { AuthForm } from './components/Auth/AuthForm';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/auth" 
          element={user ? <Navigate to="/" replace /> : <AuthForm />} 
        />
        <Route 
          path="/" 
          element={<Home />} 
        />
        <Route 
          path="/boards" 
          element={user ? <Boards /> : <Navigate to="/auth" replace />} 
        />
        <Route 
          path="/explore" 
          element={<Home />} 
        />
        <Route 
          path="/profile" 
          element={user ? <Home /> : <Navigate to="/auth" replace />} 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
