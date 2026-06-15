import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiGrid, FiShoppingBag, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import styles from '../auth/Auth.module.css';

const CustomerSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? styles.active : '';

  return (
    <aside className={styles.sidebar}>
      <h3 className={styles.sidebarTitle}>My Account</h3>
      <nav className={styles.sidebarNav}>
        <Link to="/customer/dashboard" className={`${styles.sidebarLink} ${isActive('/customer/dashboard')}`}>
          <FiGrid className={styles.sidebarIcon} /> Dashboard
        </Link>
        <Link to="/products" className={styles.sidebarLink}>
          <FiShoppingBag className={styles.sidebarIcon} /> Browse Products
        </Link>
        <Link to="/customer/orders" className={`${styles.sidebarLink} ${isActive('/customer/orders')}`}>
          <FiShoppingBag className={styles.sidebarIcon} /> My Orders
        </Link>
        <Link to="/customer/wishlist" className={`${styles.sidebarLink} ${isActive('/customer/wishlist')}`}>
          <FiHeart className={styles.sidebarIcon} /> Wishlist
        </Link>
        <Link to="/customer/settings" className={`${styles.sidebarLink} ${isActive('/customer/settings')}`}>
          <FiSettings className={styles.sidebarIcon} /> Settings
        </Link>
        <button onClick={handleLogout} className={styles.sidebarLink} style={{marginTop: 'auto', color: '#ef4444', background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer'}}>
          <FiLogOut className={styles.sidebarIcon} /> Logout
        </button>
      </nav>
    </aside>
  );
};

export default CustomerSidebar;
