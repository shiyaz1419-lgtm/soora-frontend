  import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartCount } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    age: '',
    address: '',
    pincode: ''
  });
  const [error, setError] = useState('');

  // If cart is empty navigate back
  React.useEffect(() => {
    if (cartCount === 0) {
      navigate('/cart');
    }
  }, [cartCount, navigate]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const mobileRegex = /^[0-9]{10}$/;
  const pincodeRegex = /^[0-9]{6}$/;

  const isFormValid = 
    mobileRegex.test(formData.mobile) &&
    pincodeRegex.test(formData.pincode);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Explicitly validate Mobile Number and Pincode as requested
    const mobileRegex = /^[0-9]{10}$/;
    const pincodeRegex = /^[0-9]{6}$/;

    if (!formData.mobile || !mobileRegex.test(formData.mobile)) {
      setError("Mobile number is mandatory and must be a valid 10-digit number.");
      return;
    }
    
    if (!formData.pincode || !pincodeRegex.test(formData.pincode)) {
      setError("Pincode is mandatory and must be a valid 6-digit number.");
      return;
    }

    setError(''); // Clear errors if valid
    
    navigate('/payment', { state: { shippingDetails: formData } });
  };

  if (cartCount === 0) return null;

  return (
    <div className="container checkout-container fade-in">
      <div className="checkout-layout">
        <div className="checkout-form-section">
          <h2 className="section-title">Shipping Information</h2>
          <p className="section-subtitle">Please enter your details to complete the order</p>
          
          {error && <div className="error-message" style={{ color: '#ef4444', background: '#fee2e2', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', border: '1px solid #fca5a5' }}>{error}</div>}
          
          <form onSubmit={handleSubmit} className="sleek-form">
            <div className="form-group row">
              <div className="input-field">
                <label>Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              <div className="input-field">
                <label>Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="25" min="1" max="120" />
              </div>
            </div>

            <div className="form-group row">
              <div className="input-field">
                <label>Mobile Number <span style={{color: '#ef4444'}}>*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required placeholder="9876543210" maxLength="10" />
              </div>
              <div className="input-field">
                <label>Pincode <span style={{color: '#ef4444'}}>*</span></label>
                <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required placeholder="100001" maxLength="6" />
              </div>
            </div>

            <div className="form-group full-width">
              <div className="input-field">
                <label>Complete Address</label>
                <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Apt, Street, City" rows="3"></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary submit-btn" 
              disabled={!isFormValid}
              style={{ 
                opacity: isFormValid ? 1 : 0.5, 
                cursor: isFormValid ? 'pointer' : 'not-allowed',
                transform: isFormValid ? '' : 'none'
              }}
            >
              Confirm Details &amp; Proceed
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3 className="summary-title">Order Info</h3>
          <div className="summary-items">
            {cartItems.map((item, index) => (
              <div key={index} className="summary-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-qty">x{item.quantity}</span>
                </div>
                <span className="item-total">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total to pay</span>
            <span>₹{cartItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
