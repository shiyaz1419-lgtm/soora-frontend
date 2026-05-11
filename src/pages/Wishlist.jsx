import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="container wishlist-page" style={{ padding: '4rem 2rem' }}>
      <div className="section-header-row reveal">
        <h1 className="section-title-left">
          <Heart size={32} className="inline-icon" fill="var(--accent-color)" /> 
          My Favorites
        </h1>
        <span className="item-count">{wishlist.length} items saved</span>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist reveal delay-1">
          <div className="empty-icon-circle">
            <Heart size={64} />
          </div>
          <h2>Your wishlist is empty</h2>
          <p>Save items that you like in your wishlist to review them later and purchase them.</p>
          <Link to="/" className="btn-primary">
            Explore Products <ArrowRight size={20} />
          </Link>
        </div>
      ) : (
        <div className="product-grid reveal delay-1">
          {wishlist.map(product => (
            <div key={product.id} className="wishlist-item-wrapper">
              <ProductCard product={product} />
              <div className="wishlist-actions">
                <button 
                  className="btn-wishlist-cart"
                  onClick={() => addToCart(product)}
                >
                  <ShoppingBag size={18} /> Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
