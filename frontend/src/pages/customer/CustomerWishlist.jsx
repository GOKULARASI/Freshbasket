import { useState, useEffect } from 'react';
import CustomerSidebar from './CustomerSidebar';
import styles from '../auth/Auth.module.css';
import { supabase } from '../../supabaseClient';
import ProductCard from '../../components/ProductCard';

const CustomerWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('wishlists')
        .select('*, products(*)')
        .eq('user_id', session.user.id);
        
      if (!error && data) {
        setWishlistItems(data);
      }
      setLoading(false);
    };

    fetchWishlist();
  }, []);

  return (
    <div className={styles.dashboardContainer}>
      <CustomerSidebar />
      <main className={styles.dashboardMain}>
        <div className={styles.dashboardHeader}>
          <h1>My Wishlist</h1>
          <p>Products you have saved for later.</p>
        </div>
        
        <div className="glass" style={{padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)'}}>
          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading wishlist...</p>
          ) : wishlistItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              <h2>Your wishlist is empty</h2>
              <p>Save items you like by clicking the heart icon on products.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {wishlistItems.map((item) => (
                <ProductCard key={item.id} product={item.products} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CustomerWishlist;
