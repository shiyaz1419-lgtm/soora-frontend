import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Heart, Wand2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const wishlistCount = wishlist.length;
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  // Mock data for search (in real app, this would be an API call)
  const searchDatabase = [
    { name: 'Shirt', type: 'category', link: '/men' },
    { name: 'Dress', type: 'category', link: '/women' },
    { name: 'Watch', type: 'category', link: '/electronics' },
    { name: 'Headphones', type: 'product', link: '/product/3' },
    { name: 'Sneakers', type: 'product', link: '/product/2' },
    { name: 'Denim Jacket', type: 'product', link: '/product/6' },
    { name: 'Tote Bag', type: 'product', link: '/product/4' },
    { name: 'Electronics', type: 'category', link: '/electronics' }
  ];

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = searchDatabase.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && suggestions.length > 0) {
      navigate(suggestions[0].link);
      setSearchQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (link) => {
    navigate(link);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">SOORA</Link>
        
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/men" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Men</NavLink>
          <NavLink to="/women" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Women</NavLink>
          <NavLink to="/electronics" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Electronics</NavLink>
          <NavLink to="/admin" className={({ isActive }) => `nav-link ai-link ${isActive ? 'active' : ''}`}>
            <Wand2 size={16} /> AI Studio
          </NavLink>
        </div>

        <div className="nav-actions">
          <div className="search-container">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search for products, brands & more..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchSubmit}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                onFocus={() => searchQuery && setShowSuggestions(true)}
              />
            </div>
            
            {showSuggestions && suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map((item, index) => (
                  <div 
                    key={index} 
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(item.link)}
                  >
                    <div className="suggestion-info">
                      <span className="suggestion-name">{item.name}</span>
                      <span className="suggestion-type">{item.type}</span>
                    </div>
                    <ArrowRight size={14} className="suggestion-icon" />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="nav-icons">
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
            </Link>
            <Link to="/account" className="icon-btn" aria-label="Account">
              <User size={20} />
            </Link>
            <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
