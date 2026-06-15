import { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  // Load cart from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('freshbasket_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('freshbasket_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });
    setIsCartOpen(true); // Auto open cart when item added
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const placeOrder = async (orderDetails) => {
    const hasSupabaseConfig = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
    
    const newOrder = {
      id: Math.random().toString(36).substring(2, 11),
      user_id: null,
      total: orderDetails.total,
      shipping_address: orderDetails.shipping,
      status: 'Processing',
      items: cartItems,
      paymentMethod: orderDetails.paymentMethod,
      transactionId: orderDetails.transactionId,
      createdAt: new Date().toISOString()
    };

    try {
      if (!hasSupabaseConfig) {
        // Store order locally
        console.warn('Supabase config is missing, storing order locally.');
        const allOrders = JSON.parse(localStorage.getItem('freshbasket_orders') || '[]');
        allOrders.push(newOrder);
        localStorage.setItem('freshbasket_orders', JSON.stringify(allOrders));
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
        return true;
      }

      // Try Supabase if configured
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;

      const { data: orderData, error: orderError } = await supabase.from('orders').insert({
        user_id: userId || null,
        total: orderDetails.total,
        shipping_address: orderDetails.shipping,
        status: 'Processing'
      }).select().single();

      if (orderError) {
        console.error('Error creating order in Supabase:', orderError);
        // Fallback to local storage
        const allOrders = JSON.parse(localStorage.getItem('freshbasket_orders') || '[]');
        allOrders.push(newOrder);
        localStorage.setItem('freshbasket_orders', JSON.stringify(allOrders));
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
        return true;
      }

      // Insert order items
      const itemsToInsert = cartItems.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(itemsToInsert);

      if (itemsError) {
        console.error('Error adding order items:', itemsError);
        return false;
      }

      setOrders(prev => [orderData, ...prev]);
      clearCart();
      return true;
    } catch (err) {
      console.error('Unexpected error during order placement:', err);
      return false;
    }
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    toggleCart,
    cartTotal,
    cartItemCount,
    orders,
    placeOrder
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
