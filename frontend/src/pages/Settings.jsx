import React, { useState } from 'react';
import './Settings.css';

function Settings() {
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@securesphere.com',
    role: 'Administrator',
  });

  const [notifications, setNotifications] = useState({
    email: true,
    security: true,
    reports: false,
  });

  const [saved, setSaved] = useState(false);

  const updateProfile = (field, value) => {
    setProfile({ ...profile, [field]: value });
    setSaved(false);
  };

  const toggleNotification = (field) => {
    setNotifications({ ...notifications, [field]: !notifications[field] });
    setSaved(false);
  };

  return (
    <div className="settings-page">
      <header className="settings-header">
        <div>
          <span className="settings-eyebrow">SYSTEM PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
      </header>

      <div className="settings-layout">
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Profile Information</h2>
              <p>Manage your administrator account details.</p>
            </div>
            <span className="settings-icon">♙</span>
          </div>

          <label>Full Name</label>
          <input
            value={profile.name}
            onChange={(e) => updateProfile('name', e.target.value)}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => updateProfile('email', e.target.value)}
          />

          <label>Account Role</label>
          <input value={profile.role} disabled />

          <div className="settings-note">
            Your account role is managed by the system administrator.
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to receive.</p>
            </div>
            <span className="settings-icon">♧</span>
          </div>

          <div className="settings-option">
            <div>
              <strong>Email Notifications</strong>
              <small>Receive important updates through email.</small>
            </div>
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={() => toggleNotification('email')}
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Security Alerts</strong>
              <small>Get notified about unusual security activities.</small>
            </div>
            <input
              type="checkbox"
              checked={notifications.security}
              onChange={() => toggleNotification('security')}
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Report Updates</strong>
              <small>Receive compliance and activity report updates.</small>
            </div>
            <input
              type="checkbox"
              checked={notifications.reports}
              onChange={() => toggleNotification('reports')}
            />
          </div>
        </section>

        <section className="settings-card settings-security">
          <div className="settings-card-heading">
            <div>
              <h2>Security & Privacy</h2>
              <p>Important information about your account security.</p>
            </div>
            <span className="settings-icon">♧</span>
          </div>

          <div className="settings-security-row">
            <div>
              <strong>Account Status</strong>
              <small>Your administrator account is currently active.</small>
            </div>
            <span className="settings-active">Active</span>
          </div>

          <div className="settings-security-row">
            <div>
              <strong>Access Level</strong>
              <small>Administrator permissions.</small>
            </div>
            <span className="settings-access">Administrator</span>
          </div>

          <div className="settings-security-row">
            <div>
              <strong>Password Security</strong>
              <small>Password management will be connected to the backend.</small>
            </div>
            <span className="settings-access">Managed</span>
          </div>
        </section>
      </div>

      <div className="settings-actions">
        <span className="settings-saved">
          {saved ? '✓ Preferences saved for this session' : ''}
        </span>
        <button onClick={() => setSaved(true)}>Save Changes</button>
      </div>
    </div>
  );
}

export default Settings;