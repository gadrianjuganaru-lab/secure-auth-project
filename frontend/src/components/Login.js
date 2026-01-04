import React from 'react';
import { useAuth } from '../AuthContext';

const Login = () => {
  const { login, user, logout } = useAuth();

  if (user) {
    return (
      <div className="user-info">
        <h3>Welcome, {user.name}!</h3>
        <p>Email: {user.email}</p>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h2>Secure Login System</h2>
      <button onClick={login} className="login-btn">
        Login with OAuth 2.0
      </button>
    </div>
  );
};

export default Login;