import { Plus, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isFavorite = isInWishlist(product.id);

  return (
    <div className="product-card">
      <button 
        className={`wishlist-btn ${isFavorite ? 'active' : ''}`} 
        onClick={() => toggleWishlist(product)}
        aria-label={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>
      
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container" style={{ backgroundColor: product.bgColor || '#f1f5f9' }}>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="product-image"
          />
          <div className="category-tag">{product.category}</div>
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>
        
        <div className="product-rating">
          <Star size={14} className="star-icon" fill="currentColor" />
          <span>{product.rating || '4.5'} ({product.reviews || '120'})</span>
        </div>

        <div className="product-footer">
          <span className="product-price">₹{product.price.toLocaleString()}</span>
          <button className="btn-add-cart" onClick={() => addToCart(product)}>
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
