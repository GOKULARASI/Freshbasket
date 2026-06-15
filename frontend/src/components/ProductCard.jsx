import { FiStar, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import styles from '../pages/ProductsPage.module.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.productCard}>
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.name} className={styles.productImage} />
      </div>
      <div className={styles.productInfo}>
        <span className={styles.productCategory}>{product.category}</span>
        <h3 className={styles.productName}>{product.name}</h3>
        <div className={styles.productRating}>
          <FiStar className={styles.starIcon} /> {product.rating}
        </div>
        <div className={styles.productFooter}>
          <p className={styles.productPrice}>
            ₹{product.price.toFixed(2)} <span className={styles.productUnit}>/{product.unit}</span>
          </p>
          <button 
            className={styles.addToCartBtn} 
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
