import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import './MyOrders.css';

const MyOrders = () => {
  const { orders } = useCart();

  return (
    <div className="container orders-page fade-in">
      <div className="orders-header">
        <h2>My Orders</h2>
        <p>View and track your previous purchases</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <Package size={60} color="var(--border-color)" />
          <h3>No Orders Yet</h3>
          <p>You haven't placed any orders. Start browsing our collection!</p>
          <Link to="/" className="btn-primary" style={{marginTop: '1rem', display: 'inline-block'}}>Shop Now</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order, index) => (
            <div key={index} className="order-card">
              <div className="order-card-header">
                <div className="order-meta">
                  <span className="order-id">{order.id}</span>
                  <span className="order-date">Placed on {order.date}</span>
                </div>
                <div className="order-status-badge">
                  {order.status || 'Processing'}
                </div>
              </div>
              <div className="order-items-scroll">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item-mini">
                    <img src={item.imageUrl} alt={item.name} />
                    <div className="item-mini-details">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-card-footer">
                <div className="order-total">
                  Total: <strong>₹{order.total.toFixed(2)}</strong>
                </div>
                <Link to="/tracking" className="btn-secondary small-btn">Track Order</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
