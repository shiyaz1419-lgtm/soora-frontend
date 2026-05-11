import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, MapPin, Clock, ArrowLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const Tracking = () => {
  const { id } = useParams();
  const [activeStep, setActiveStep] = useState(2); // Mocked progress

  const steps = [
    { title: 'Order Placed', time: 'Oct 24, 2025 - 10:30 AM', icon: <Package size={20} />, status: 'completed' },
    { title: 'Processing', time: 'Oct 24, 2025 - 02:15 PM', icon: <Sparkles size={20} />, status: 'completed' },
    { title: 'In Transit', time: 'Oct 25, 2025 - 09:00 AM', icon: <Truck size={20} />, status: 'active' },
    { title: 'Delivered', time: 'Expected by Oct 26', icon: <CheckCircle size={20} />, status: 'pending' },
  ];

  return (
    <div className="tracking-container reveal">
      <div className="container">
        <Link to="/orders" className="back-link">
          <ArrowLeft size={18} /> Back to My Orders
        </Link>
        
        <div className="tracking-header">
          <div className="order-summary-card">
            <span className="order-badge">Active Order</span>
            <h1>Track Order #SOORA-{id || '89234'}</h1>
            <p>Estimated Delivery: <strong>Tomorrow, Oct 26</strong></p>
          </div>
          
          <div className="delivery-status-indicator">
            <div className="pulse-dot"></div>
            <span>On the way to your city</span>
          </div>
        </div>

        <div className="tracking-card">
          <div className="tracking-progress-wrapper">
            <div className="progress-line">
              <div 
                className="progress-fill" 
                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
            
            <div className="steps-row">
              {steps.map((step, index) => (
                <div 
                  key={index} 
                  className={`step-item ${index <= activeStep ? 'active' : ''} ${index === activeStep ? 'current' : ''}`}
                >
                  <div className="step-icon-box">
                    {step.icon}
                  </div>
                  <div className="step-content">
                    <h4>{step.title}</h4>
                    <span>{step.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="tracking-details-grid">
            <div className="detail-card glass">
                <h3><MapPin size={20} /> Shipping Address</h3>
                <p>John Doe</p>
                <p>123 Luxury Avenue, Suite 405</p>
                <p>Beverly Hills, CA 90210</p>
                <p>United States</p>
            </div>
            
            <div className="detail-card glass">
                <h3><Clock size={20} /> Shipment History</h3>
                <div className="history-list">
                    <div className="history-item">
                        <span className="dot"></span>
                        <div>
                            <p>Arrived at regional sorting center</p>
                            <span>New York, NY - 08:30 AM</span>
                        </div>
                    </div>
                    <div className="history-item">
                        <span className="dot"></span>
                        <div>
                            <p>Departed from warehouse</p>
                            <span>Edison, NJ - 04:00 AM</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
