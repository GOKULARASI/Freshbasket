import { useState, useEffect } from 'react';
import CustomerSidebar from './CustomerSidebar';
import styles from '../auth/Auth.module.css';
import { supabase } from '../../supabaseClient';

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*, products(*))')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching orders:', error);
      } else {
        setOrders(data || []);
      }
      setLoading(false);
    };

    fetchOrders();
  }, []);

  return (
    <div className={styles.dashboardContainer}>
      <CustomerSidebar />
      <main className={styles.dashboardMain}>
        <div className={styles.dashboardHeader}>
          <h1>My Orders</h1>
          <p>View your complete order history.</p>
        </div>
        
        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="glass" style={{padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)'}}>
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              <h2>No orders found</h2>
              <p>You haven't placed any orders yet.</p>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => (
              <div key={order.id} className="glass" style={{padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)'}}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <div>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Order #{order.id.slice(0, 8)}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '2rem', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      {order.status}
                    </span>
                    <p style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>₹{order.total.toFixed(2)}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {order.order_items.map((item, index) => (
                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-primary)' }}>
                      <span>{item.quantity}x {item.products?.name || 'Unknown Product'}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomerOrders;
