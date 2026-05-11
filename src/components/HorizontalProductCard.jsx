import React from 'react';
import { Plus, Star, Heart, Truck, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const HorizontalProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isFavorite = isInWishlist(product.id);

  return (
    <div className="horizontal-product-card glass">
      <Link to={`/product/${product.id}`} className="horizontal-card-image-link">
        <div className="horizontal-image-container" style={{ backgroundColor: product.bgColor || '#f8fafc' }}>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="horizontal-product-image"
          />
        </div>
      </Link>
      
      <div className="horizontal-card-info">
        <div className="horizontal-card-header">
            <Link to={`/product/${product.id}`} className="product-title-link">
                <h3 className="horizontal-title">{product.name}</h3>
            </Link>
            <button 
                className={`horizontal-wishlist-btn ${isFavorite ? 'active' : ''}`} 
                onClick={() => toggleWishlist(product)}
            >
                <Heart size={20} fill={isFavorite ? "var(--accent-color)" : "none"} />
            </button>
        </div>

        <div className="horizontal-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < 4 ? "#f59e0b" : "none"} color={i < 4 ? "#f59e0b" : "#cbd5e1"} />
            ))}
          </div>
          <span>4.8 (120 reviews)</span>
        </div>

        <p className="horizontal-desc">
            Experience the perfect blend of premium craftsmanship and modern aesthetics. This collection is designed to provide unmatched comfort and style.
        </p>

        <div className="horizontal-badges">
            <span className="badge"><Truck size={14} /> Free Delivery</span>
            <span className="badge"><ShieldCheck size={14} /> Secure Payment</span>
            <span className="badge"><Clock size={14} /> 30-Day Returns</span>
        </div>

        <div className="horizontal-card-footer">
          <div className="horizontal-price-box">
             <span className="price-label">Price</span>
             <span className="horizontal-price">₹{product.price.toLocaleString()}</span>
          </div>
          <button className="btn-horizontal-add" onClick={() => addToCart(product)}>
            Add to Cart <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HorizontalProductCard;
