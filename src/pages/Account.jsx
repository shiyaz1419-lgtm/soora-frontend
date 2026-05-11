import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, LogOut, Package, Heart, MapPin, Settings } from 'lucide-react';
import './Login.css';

const Account = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('soora_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('soora_user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="account-page-wrapper">
      <div className="container account-container">
        <div className="account-header reveal">
          <div className="user-avatar-large">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="user-intro">
            <h1>Welcome, {user.name}</h1>
            <p className="user-email-badge"><Mail size={14} /> {user.email}</p>
          </div>
          <button className="btn-logout-top" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="account-grid">
          {/* Main Content */}
          <div className="account-main-cards">
            <div className="premium-account-card reveal delay-1">
              <h3><Package size={20} /> Recent Orders</h3>
              <div className="empty-state-mini">
                <p>You haven't placed any orders yet.</p>
                <button className="btn-shop-mini" onClick={() => navigate('/men')}>Start Shopping</button>
              </div>
            </div>

            <div className="premium-account-card reveal delay-2">
              <h3><Heart size={20} /> My Wishlist</h3>
              <div className="empty-state-mini">
                <p>Your wishlist is currently empty.</p>
                <button className="btn-shop-mini" onClick={() => navigate('/women')}>Explore Trends</button>
              </div>
            </div>
          </div>

          {/* Sidebar / Quick Actions */}
          <div className="account-sidebar reveal delay-3">
            <div className="sidebar-card">
              <h3>Settings & Privacy</h3>
              <div className="sidebar-links">
                <button className="sidebar-link"><User size={18} /> Edit Profile</button>
                <button className="sidebar-link"><MapPin size={18} /> Saved Addresses</button>
                <button className="sidebar-link"><Shield size={18} /> Security</button>
                <button className="sidebar-link"><Settings size={18} /> Preferences</button>
              </div>
            </div>

            <div className="membership-card">
              <div className="membership-glow"></div>
              <h4>SOORA Elite</h4>
              <p>Exclusive benefits and early access to drops.</p>
              <button className="btn-elite">Join Elite</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
