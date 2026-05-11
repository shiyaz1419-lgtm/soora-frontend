import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, ShieldCheck, CheckCircle, Smartphone } from 'lucide-react';
import './Payment.css';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, addOrder, clearCart } = useCart();

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activeMethod, setActiveMethod] = useState('card');
  const [lastOrder, setLastOrder] = useState(null);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const shippingDetails = location.state?.shippingDetails;
  const totalAmount = cartItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  // Protect route
  useEffect(() => {
    if (!shippingDetails || (cartItems.length === 0 && !paymentSuccess)) {
      navigate('/cart');
    }
  }, [shippingDetails, cartItems, navigate, paymentSuccess]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate fake payment processing delay
    setTimeout(() => {
      // Create new order record
      const newOrder = {
        id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
        items: [...cartItems],
        total: totalAmount,
        status: 'Processing',
        shippingDetails: shippingDetails
      };

      setLastOrder(newOrder);
      addOrder(newOrder); // Save to history
      clearCart(); // Wipe current cart
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2500);
  };

  if (paymentSuccess) {
    return (
      <div className="container payment-container success-state">
        <div style={{ marginBottom: '1rem', background: '#ecfdf5', padding: '2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle size={80} color="#10b981" />
        </div>
        <h2>Payment Successful!</h2>
        <h2 style={{ color: 'var(--text-main)', marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '1.8rem' }}>Order Confirmed</h2>
        <p>Thank you for your purchase, <strong>{shippingDetails?.name || 'Customer'}</strong>. Your order will be shipped to <strong>{shippingDetails?.pincode}</strong> shortly.</p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem' }}>
          <button className="btn-primary" onClick={() => navigate('/tracking', { state: { order: lastOrder } })}>Track Order</button>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'transparent',
              color: 'var(--primary-color)',
              border: '2px solid var(--primary-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '0 2.5rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (!shippingDetails) return null;

  return (
    <div className="container payment-container fade-in">
      <div className="payment-layout">
        <div className="payment-form-section">
          <div className="payment-header-row">
            <h2 className="section-title">Payment Details</h2>
            <div className="secure-badge">
              <ShieldCheck size={18} />
              <span>Secure Checkout</span>
            </div>
          </div>
          <p className="section-subtitle">Complete your purchase by providing your payment details.</p>

          <form onSubmit={handlePayment} className="sleek-form payment-form">
            <div className="payment-methods">
              <div
                className={`method ${activeMethod === 'card' ? 'active' : ''}`}
                onClick={() => setActiveMethod('card')}
              >
                <CreditCard size={24} />
                <span>Credit / Debit Card</span>
              </div>
              <div
                className={`method ${activeMethod === 'upi' ? 'active' : ''}`}
                onClick={() => setActiveMethod('upi')}
              >
                <Smartphone size={24} />
                <span>UPI ID</span>
              </div>
            </div>

            {activeMethod === 'card' ? (
              <>
                <div className="form-group full-width fade-in">
                  <div className="input-field">
                    <label>Cardholder Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                  </div>
                </div>

                <div className="form-group full-width fade-in">
                  <div className="input-field">
                    <label>Card Number</label>
                    <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} required placeholder="XXXX XXXX XXXX XXXX" maxLength="19" />
                  </div>
                </div>

                <div className="form-group row fade-in">
                  <div className="input-field">
                    <label>Expiry Date</label>
                    <input type="text" name="expiry" value={formData.expiry} onChange={handleChange} required placeholder="MM/YY" maxLength="5" />
                  </div>
                  <div className="input-field">
                    <label>CVV</label>
                    <input type="password" name="cvv" value={formData.cvv} onChange={handleChange} required placeholder="123" maxLength="4" />
                  </div>
                </div>
              </>
            ) : (
              <div className="form-group full-width fade-in p-4" style={{ padding: '1rem 0 2rem 0' }}>
                <div className="input-field">
                  <label>Enter your UPI ID</label>
                  <input type="text" placeholder="example@upi" required />
                </div>
              </div>
            )}

            <button type="submit" className="btn-primary submit-btn" disabled={isProcessing}>
              {isProcessing ? 'Processing Transaction...' : `Pay ₹${totalAmount.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3 className="summary-title">Order Summary</h3>
          <div className="summary-items">
            {cartItems.map((item, index) => (
              <div key={index} className="summary-item">
                <div className="item-info">
                  <span className="item-name" style={{ maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'inline-block' }}>{item.name}</span>
                  <span className="item-qty" style={{ marginLeft: '0.5rem' }}>x{item.quantity}</span>
                </div>
                <span className="item-total">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total amount</span>
            <span>₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
