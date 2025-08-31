import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>Welcome, {user?.username}!</h2>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </nav>
      
      <div className="dashboard-content">
        <div className="welcome-card">
          <h1>🎉 Welcome to Your Dashboard</h1>
          <p>You have successfully logged in to the system.</p>
        </div>
        
        <div className="user-info-card">
          <h3>User Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Username:</label>
              <span>{user?.username}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{user?.email}</span>
            </div>
            <div className="info-item">
              <label>User ID:</label>
              <span>{user?.id}</span>
            </div>
          </div>
        </div>
        
        <div className="features-card">
          <h3>Available Features</h3>
          <ul className="features-list">
            <li>✅ Secure Authentication</li>
            <li>✅ User Registration</li>
            <li>✅ Protected Routes</li>
            <li>✅ JWT Token Management</li>
            <li>✅ MongoDB Integration</li>
            <li>✅ Responsive Design</li>
          </ul>
        </div>
        
        <div className="stats-card">
          <h3>System Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Active Sessions</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24h</div>
              <div className="stat-label">Token Expiry</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
