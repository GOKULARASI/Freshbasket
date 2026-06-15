import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiMoon, FiSun, FiMenu, FiX, FiLogOut, FiSearch } from 'react-icons/fi';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

const Navbar = ({ isDark, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItemCount, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`container ${styles.navContainer}`}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🧺</span>
          <span className={styles.logoText}>FreshBasket</span>
        </Link>

        {/* Desktop Links */}
        <div className={styles.desktopLinks}>
          <Link to="/" className={styles.navLink}>Home</Link>
          <Link to="/products" className={styles.navLink}>Shop</Link>
          <Link to="/categories" className={styles.navLink}>Categories</Link>
        </div>

        {/* Global Search */}
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input 
            type="text" 
            placeholder="Search products..." 
            className={styles.navSearchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className={styles.navSearchBtn}>
            <FiSearch />
          </button>
        </form>

        {/* Actions */}
        <div className={styles.actions}>
          <button onClick={toggleTheme} className={styles.iconBtn} aria-label="Toggle Theme">
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          
          <button onClick={() => setIsCartOpen(true)} className={styles.iconBtn} aria-label="Open Cart">
            <FiShoppingBag />
            {cartItemCount > 0 && <span className={styles.badge}>{cartItemCount}</span>}
          </button>
          
          {user ? (
            <div className={styles.userMenu}>
              <Link to="/customer/dashboard" className={styles.loginBtn}>
                <FiUser />
                <span>{user.name}</span>
              </Link>
            </div>
          ) : (
            <Link to="/login" className={styles.loginBtn}>
              <FiUser />
              <span>Login</span>
            </Link>
          )}
          
          {/* Mobile Menu Toggle */}
          <button 
            className={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={styles.mobileMenu}
          >
            <Link to="/" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link to="/categories" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Categories</Link>
            
            {user ? (
              <>
                <Link to="/customer/dashboard" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                <button className={styles.mobileLink} onClick={() => { handleLogout(); setIsMenuOpen(false); }} style={{textAlign: 'left', background: 'none', border: 'none', color: '#ef4444'}}>Logout</button>
              </>
            ) : (
              <Link to="/login" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Login / Register</Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
