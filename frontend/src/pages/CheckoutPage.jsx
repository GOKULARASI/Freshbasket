import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMapPin, FiCreditCard, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const { cartItems, cartTotal, placeOrder } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiTransactionId, setUpiTransactionId] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const shippingCost = 50.00;
  const tax = cartTotal * 0.08; // 8% mock tax
  const finalTotal = cartTotal + shippingCost + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const success = await placeOrder({
      total: finalTotal,
      shipping: formData,
      paymentMethod: paymentMethod,
      transactionId: paymentMethod === 'gpay' ? upiTransactionId : 'CARD-' + formData.cardNumber.slice(-4)
    });
    
    setIsSubmitting(false);
    if (success) {
      setOrderPlaced(true);
    } else {
      alert("There was an error placing your order. Please try again.");
    }
  };

  if (orderPlaced) {
    return (
      <div className={`container ${styles.checkoutContainer}`}>
        <div className={styles.emptyState}>
          <FiCheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with FreshBasket. Your order is being processed.</p>
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className={`container ${styles.checkoutContainer}`}>
        <div className={styles.emptyState}>
          <h2>Your cart is empty</h2>
          <p>You need to add items to your cart before proceeding to checkout.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`container ${styles.checkoutContainer}`}>
      <h1 className={styles.title}>Checkout</h1>
      
      <form onSubmit={handleSubmit} className={styles.checkoutGrid}>
        <div>
          {/* Shipping Details */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}><FiMapPin /> Shipping Information</h2>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>First Name</label>
                <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} />
              </div>
              <div className={styles.inputGroup}>
                <label>Last Name</label>
                <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} />
              </div>
              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label>Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} />
              </div>
              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label>Street Address</label>
                <input required type="text" name="address" value={formData.address} onChange={handleInputChange} />
              </div>
              <div className={styles.inputGroup}>
                <label>City</label>
                <input required type="text" name="city" value={formData.city} onChange={handleInputChange} />
              </div>
              <div className={styles.inputGroup}>
                <label>ZIP Code</label>
                <input required type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} />
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}><FiCreditCard /> Payment Details</h2>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="card" 
                  checked={paymentMethod === 'card'} 
                  onChange={() => setPaymentMethod('card')} 
                />
                Credit / Debit Card
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="gpay" 
                  checked={paymentMethod === 'gpay'} 
                  onChange={() => setPaymentMethod('gpay')} 
                />
                Google Pay (UPI)
              </label>
            </div>

            {paymentMethod === 'card' ? (
              <div className={styles.formGrid}>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label>Card Number</label>
                  <input required type="text" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleInputChange} />
                </div>
                <div className={styles.inputGroup}>
                  <label>Expiry Date</label>
                  <input required type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} />
                </div>
                <div className={styles.inputGroup}>
                  <label>CVV</label>
                  <input required type="text" name="cvv" placeholder="123" value={formData.cvv} onChange={handleInputChange} />
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" style={{ height: '24px' }} />
                  Pay using Google Pay
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                  Scan the QR code below or click the button to pay directly via Google Pay.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ backgroundColor: 'white', padding: '0.5rem', borderRadius: '0.5rem', display: 'inline-block' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`upi://pay?pa=gokularasi03@okaxis&pn=Fresh Basket&cu=INR&am=${finalTotal.toFixed(2)}`)}`} 
                      alt="GPay QR Code" 
                      style={{ display: 'block', width: '150px', height: '150px' }}
                    />
                  </div>
                  
                  <a 
                    href={`upi://pay?pa=gokularasi03@okaxis&pn=Fresh Basket&cu=INR&am=${finalTotal.toFixed(2)}`}
                    className={`btn-primary`}
                    style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}
                  >
                    Open Google Pay Directly
                  </a>
                </div>

                <div className={styles.inputGroup}>
                  <label>Enter UPI Transaction ID (Required)</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. 123456789012" 
                    value={upiTransactionId} 
                    onChange={(e) => setUpiTransactionId(e.target.value)} 
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className={styles.summarySection}>
          <h2 className={styles.sectionTitle}>Order Summary</h2>
          <div style={{ marginBottom: '1.5rem' }}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.summaryItem} style={{ color: 'var(--text-primary)' }}>
                <span>{item.quantity}x {item.name}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className={styles.summaryItem}>
            <span>Subtotal</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryItem}>
            <span>Shipping</span>
            <span>₹{shippingCost.toFixed(2)}</span>
          </div>
          <div className={styles.summaryItem}>
            <span>Estimated Tax</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>
          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span>₹{finalTotal.toFixed(2)}</span>
          </div>
          
          <button 
            type="submit" 
            className={`btn-primary ${styles.placeOrderBtn}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
