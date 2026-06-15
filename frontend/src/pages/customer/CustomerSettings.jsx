import { useState, useEffect } from 'react';
import CustomerSidebar from './CustomerSidebar';
import { useAuth } from '../../context/AuthContext';
import styles from '../auth/Auth.module.css';

const CustomerSettings = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        password: ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setStatusType('');

    if (!formData.name || !formData.email) {
      setStatusType('error');
      setStatusMessage('Name and email cannot be empty.');
      return;
    }

    try {
      await updateProfile({
        name: formData.name,
        email: formData.email,
      });
      setStatusType('success');
      setStatusMessage('Settings saved successfully.');
    } catch (error) {
      console.error('Profile update failed:', error);
      setStatusType('error');
      setStatusMessage(error.message || 'Unable to save settings.');
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      <CustomerSidebar />
      <main className={styles.dashboardMain}>
        <div className={styles.dashboardHeader}>
          <h1>Account Settings</h1>
          <p>Update your personal information and preferences.</p>
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)', maxWidth: '600px' }}>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {statusMessage && (
              <div style={{ color: statusType === 'success' ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                {statusMessage}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: '500', color: 'var(--text-primary)' }}>New Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current password"
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
              Save Changes
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CustomerSettings;
