import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiTruck, FiClock, FiShield } from 'react-icons/fi';
import styles from './LandingPage.module.css';

const categories = [
  { id: 1, name: 'Fresh Fruits', icon: '🍎', color: '#ff6b6b' },
  { id: 2, name: 'Vegetables', icon: '🥕', color: '#4ecdc4' },
  { id: 3, name: 'Dairy & Eggs', icon: '🥚', color: '#ffe66d' },
  { id: 4, name: 'Bakery', icon: '🥐', color: '#f7b731' },
  { id: 5, name: 'Meat & Seafood', icon: '🥩', color: '#ff7979' },
  { id: 6, name: 'Beverages', icon: '🥤', color: '#686de0' },
];

const featuredProducts = [
  { id: 1, name: 'Organic Bananas', price: 80, unit: 'kg', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', rating: 4.8 },
  { id: 2, name: 'Fresh Avocados', price: 250, unit: 'pack', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', rating: 4.9 },
  { id: 3, name: 'Whole Milk', price: 65, unit: 'liter', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', rating: 4.7 },
  { id: 4, name: 'Sourdough Bread', price: 150, unit: 'loaf', image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fa08?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', rating: 4.9 },
];

const testimonials = [
  { id: 1, name: 'Sarah Johnson', role: 'Regular Customer', text: 'FreshBasket has completely changed how I shop. The quality of produce is always top-notch and delivery is incredibly fast!', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Michael Chen', role: 'Busy Professional', text: 'I love tracking my order in real-time. The drivers are polite and the groceries are always packed perfectly.', avatar: 'https://i.pravatar.cc/150?img=11' },
];

const LandingPage = () => {
  return (
    <div className={styles.landingPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.heroBadge}>🚀 #1 Smart Grocery Delivery</span>
            <h1 className={styles.heroTitle}>
              Fresh Groceries Delivered <br/>
              <span className={styles.highlight}>in Minutes.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Experience the future of grocery shopping. Get farm-fresh produce, daily essentials, and more delivered straight to your door.
            </p>
            <div className={styles.heroActions}>
              <Link to="/products" className="btn-primary">
                Shop Now <FiArrowRight />
              </Link>
              <Link to="/how-it-works" className="btn-secondary">
                How It Works
              </Link>
            </div>
            
            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>10k+</span>
                <span className={styles.statLabel}>Products</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50k+</span>
                <span className={styles.statLabel}>Customers</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>4.9/5</span>
                <span className={styles.statLabel}>App Rating</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.heroImageContainer}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.blob}></div>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3" 
              alt="Fresh Groceries" 
              className={styles.heroImage}
            />
            {/* Floating Elements */}
            <motion.div 
              className={styles.floatingCard}
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <div className={styles.deliveryStatus}>
                <FiTruck className={styles.statusIcon} />
                <div>
                  <p className={styles.statusTitle}>Arriving in</p>
                  <p className={styles.statusTime}>15 mins</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} style={{backgroundColor: 'rgba(16, 185, 129, 0.1)'}}><FiClock color="var(--primary)" /></div>
              <h3>Super Fast Delivery</h3>
              <p>We deliver your groceries in as little as 30 minutes. Track your order in real-time.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} style={{backgroundColor: 'rgba(245, 158, 11, 0.1)'}}><FiStar color="var(--secondary)" /></div>
              <h3>Premium Quality</h3>
              <p>We partner with top local farms and brands to ensure you get the freshest products.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} style={{backgroundColor: 'rgba(59, 130, 246, 0.1)'}}><FiShield color="#3b82f6" /></div>
              <h3>Secure Payments</h3>
              <p>Your transactions are 100% safe and secure. Multiple payment options available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Shop by Category</h2>
            <Link to="/categories" className={styles.viewAll}>View All <FiArrowRight /></Link>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((cat, index) => (
              <motion.Link 
                to={`/category/${cat.id}`} 
                key={cat.id}
                className={styles.categoryCard}
                whileHover={{ y: -5, boxShadow: 'var(--shadow-md)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={styles.categoryIconBg} style={{ backgroundColor: `${cat.color}20` }}>
                  <span className={styles.categoryIconText}>{cat.icon}</span>
                </div>
                <h3 className={styles.categoryName}>{cat.name}</h3>
              </motion.Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.products}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Bestsellers</h2>
            <Link to="/products" className={styles.viewAll}>Shop All <FiArrowRight /></Link>
          </div>
          <div className={styles.productGrid}>
            {featuredProducts.map((product, index) => (
              <motion.div 
                key={product.id} 
                className={styles.productCard}
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={styles.productImageWrapper}>
                  <img src={product.image} alt={product.name} className={styles.productImage} />
                  <button className={styles.addBtn}>+</button>
                </div>
                <div className={styles.productInfo}>
                  <div className={styles.productRating}>
                    <FiStar className={styles.starIcon} /> {product.rating}
                  </div>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productPrice}>
                    ₹{product.price} <span className={styles.productUnit}>/{product.unit}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{textAlign: 'center', marginBottom: '3rem'}}>What Our Customers Say</h2>
          <div className={styles.testimonialGrid}>
            {testimonials.map((test) => (
              <div key={test.id} className={styles.testimonialCard}>
                <div className={styles.testHeader}>
                  <img src={test.avatar} alt={test.name} className={styles.avatar} />
                  <div>
                    <h4 className={styles.testName}>{test.name}</h4>
                    <p className={styles.testRole}>{test.role}</p>
                  </div>
                </div>
                <p className={styles.testText}>"{test.text}"</p>
                <div className={styles.testStars}>
                  {[1,2,3,4,5].map(i => <FiStar key={i} className={styles.starIcon} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
