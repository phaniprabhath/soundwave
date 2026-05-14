import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Profile.css';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="back-nav">
        <Link to="/">Home</Link>
      </div>

      <main className="main-content">
        <h1>User Profile</h1>

        <div className="profile-container">
          <div className="profile-card">
            <h2>{user?.name}</h2>
            <div className="profile-info">
              <div className="info-row">
                <label>Email:</label>
                <span>{user?.email}</span>
              </div>
              <div className="info-row">
                <label>Account Type:</label>
                <span>{user?.isAdmin ? 'Administrator' : 'Standard User'}</span>
              </div>
              <div className="info-row">
                <label>Member Since:</label>
                <span>
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </span>
              </div>
            </div>
          </div>

          <div className="settings-card">
            <h3>Preferences</h3>
            <div className="setting-item">
              <label>Notifications</label>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="setting-item">
              <label>Private Profile</label>
              <input type="checkbox" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
