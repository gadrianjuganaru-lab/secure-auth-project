import React from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './components/Login';
import './App.css';

const AppContent = () => {
  const { loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔐 Secure Auth System</h1>
        <Login />
      </header>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;