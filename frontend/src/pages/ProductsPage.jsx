import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import styles from './ProductsPage.module.css';
import { supabase } from '../supabaseClient';

const categories = ['All', 'Fruits', 'Vegetables', 'Dairy & Eggs', 'Bakery', 'Meat & Seafood'];

const mockProducts = [
  { id: 1, name: 'Organic Bananas', price: 80, unit: 'kg', category: 'Fruits', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&auto=format&fit=crop&q=60', rating: 4.8 },
  { id: 2, name: 'Fresh Avocados', price: 250, unit: 'pack', category: 'Fruits', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60', rating: 4.9 },
  { id: 3, name: 'Whole Milk', price: 65, unit: 'liter', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60', rating: 4.7 },
  { id: 4, name: 'Sourdough Bread', price: 150, unit: 'loaf', category: 'Bakery', image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fa08?w=500&auto=format&fit=crop&q=60', rating: 4.9 },
  { id: 5, name: 'Garden Salad Mix', price: 120, unit: 'pack', category: 'Vegetables', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=500&auto=format&fit=crop&q=60', rating: 4.6 },
  { id: 6, name: 'Salmon Fillet', price: 420, unit: 'kg', category: 'Meat & Seafood', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=60', rating: 4.8 }
];

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (searchParams.has('search')) {
      setSearchTerm(searchParams.get('search') || '');
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const hasSupabaseConfig = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
      if (!hasSupabaseConfig) {
        console.warn('Supabase config is missing, using mock product data instead.');
        setProducts(mockProducts);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.from('products').select('*');
      if (error) {
        console.error('Error fetching products from Supabase:', error);
        setProducts(mockProducts);
      } else {
        setProducts(data || mockProducts);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  // Filter products based on search term and selected category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={`container ${styles.productsContainer}`}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Our Products</h1>
        <div className={styles.searchBar}>
          <FiSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search groceries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.filters} style={{ marginBottom: '2rem' }}>
        {categories.map(category => (
          <button
            key={category}
            className={styles.categoryFilter}
            style={{
              backgroundColor: selectedCategory === category ? 'var(--primary)' : 'var(--bg-secondary)',
              color: selectedCategory === category ? 'white' : 'var(--text-primary)',
              border: selectedCategory === category ? '1px solid var(--primary)' : '1px solid var(--border-color)'
            }}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <h3>No products found</h3>
          <p>Try adjusting your search or category filter.</p>
        </div>
      ) : (
        <motion.div 
          className={styles.productGrid}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default ProductsPage;
