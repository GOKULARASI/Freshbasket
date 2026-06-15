import { Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import CustomerSidebar from './CustomerSidebar';
import styles from '../auth/Auth.module.css'; // Reusing dashboard layout styles

const CustomerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className={styles.dashboardContainer}>
      <CustomerSidebar />
      
      <main className={styles.dashboardMain}>
        <div className={styles.dashboardHeader}>
          <h1>Welcome, {user?.name || 'Guest'}!</h1>
          <p>Here is an overview of your account and recent activity.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div className="glass" style={{padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)'}}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><FiUser /> Profile Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-primary)' }}>
              <p><strong>Name:</strong> {user?.name || 'N/A'}</p>
              <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
              <p><strong>Role:</strong> <span style={{ textTransform: 'capitalize' }}>{user?.role || 'Customer'}</span></p>
            </div>
            <Link to="/customer/settings" className="btn-secondary" style={{marginTop: '1.5rem', display: 'inline-block'}}>
              Edit Profile
            </Link>
          </div>

          <div className="glass" style={{padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)'}}>
            <h2>Recent Orders</h2>
            <p style={{color: 'var(--text-muted)', marginTop: '1rem'}}>You have no recent orders. Time to start shopping!</p>
            <Link to="/products" className="btn-primary" style={{marginTop: '1.5rem', display: 'inline-block'}}>
              Start Shopping
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
