import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>🧺</span>
            <span className={styles.logoText}>FreshBasket</span>
          </Link>
          <p className={styles.brandDesc}>
            Your one-stop smart grocery delivery platform. Fresh produce delivered directly to your doorstep with speed and reliability.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}><FiInstagram /></a>
            <a href="#" className={styles.socialIcon}><FiTwitter /></a>
            <a href="#" className={styles.socialIcon}><FiFacebook /></a>
          </div>
        </div>

        <div className={styles.footerLinks}>
          <h4 className={styles.linkTitle}>Quick Links</h4>
          <Link to="/products">Shop Groceries</Link>
          <Link to="/categories">Browse Categories</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>


        <div className={styles.footerContact}>
          <h4 className={styles.linkTitle}>Contact Us</h4>
          <p><FiMapPin className={styles.icon} /> 123 Fresh Street, Green City, 10012</p>
          <p><FiPhone className={styles.icon} /> +1 (555) 123-4567</p>
          <p><FiMail className={styles.icon} /> support@freshbasket.com</p>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} FreshBasket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
