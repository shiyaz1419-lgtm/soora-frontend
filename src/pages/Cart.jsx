import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center', minHeight: '60vh' }}>
        <div style={{ maxWidth: 400, margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>Looks like you haven't added anything to your cart yet. Discover our premium collections to get started.</p>
          <Link to="/" className="btn-primary">
            Start Shopping <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--primary-color)' }}>Shopping Cart</h2>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => {
            const baseId = item.id.toString().split('-')[0];
            return (
              <div key={item.id} className="cart-item">
                <Link to={`/product/${baseId}`} className="cart-item-image-link">
                  <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                </Link>
                <div className="cart-item-details">
                  <Link to={`/product/${baseId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">₹{item.price.toFixed(2)}</p>
                </div>
              <div className="cart-item-actions">
                <div className="quantity-control">
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">
                    <Minus size={14} />
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">
                    <Plus size={14} />
                  </button>
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
                  <Trash2 size={18} />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          );})}
        </div>
        
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-primary checkout-btn" style={{ textAlign: 'center', display: 'block', textDecoration: 'none' }}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
