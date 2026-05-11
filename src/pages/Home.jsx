import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, Star, Users, ShieldCheck, Headphones, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setProducts([
          { id: 1, name: 'Minimalist Watch V2', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviews: 243, bgColor: '#f1f5f9' },
          { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', rating: 4.7, reviews: 512, bgColor: '#fee2e2' },
          { id: 3, name: 'Premium Wireless Headphones', price: 299.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', rating: 4.9, reviews: 732, bgColor: '#fef9c3' },
          { id: 4, name: 'Classic Leather Tote', price: 159.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80', rating: 4.6, reviews: 192, bgColor: '#ffedd5' },
          { id: 5, name: 'Pro Smart Watch Ultra', price: 349.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviews: 321, bgColor: '#f3f4f6' },
          { id: 6, name: 'Signature Denim Jacket', price: 110.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400&q=80', rating: 4.7, reviews: 165, bgColor: '#f1f5f9' },
        ]);
        setLoading(false);
      });

    const history = JSON.parse(localStorage.getItem('soora_browsing_history') || '[]');
    if (history.length > 0) {
      const mockFullData = [
        { id: 1, name: 'Minimalist Watch V2', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80' },
        { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' }
      ];
      const viewedProducts = history.map(id => mockFullData.find(p => p.id === id)).filter(Boolean);
      setRecentlyViewed(viewedProducts);
    }
  }, []);

  return (
    <div className="home-page">
      <section className="hero-section reveal">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="premium-badge">
              <Sparkles size={14} /> Premium Collection 2026
            </div>
            <h1>Elevate Your Lifestyle</h1>
            <p className="hero-desc">
              Discover a curated collection of premium fashion, accessories, and modern technology. 
              Designed for elegance and engineered for excellence.
            </p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => navigate('/men')}>Explore Collection <ArrowRight size={18} /></button>
              <button className="btn-ghost" onClick={() => navigate('/women')}>Shop Now</button>
            </div>
            
            <div className="stats-bar">
              <div className="stat-item">
                <Users size={20} />
                <div>
                  <h4>10K+</h4>
                  <span>Happy Customers</span>
                </div>
              </div>
              <div className="stat-item">
                <Sparkles size={20} />
                <div>
                  <h4>500+</h4>
                  <span>Premium Products</span>
                </div>
              </div>
              <div className="stat-item">
                <Headphones size={20} />
                <div>
                  <h4>24/7</h4>
                  <span>Customer Support</span>
                </div>
              </div>
              <div className="stat-item">
                <ShieldCheck size={20} />
                <div>
                  <h4>100%</h4>
                  <span>Secure Shopping</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="main-image">
               <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80" alt="Fashion Model" />
            </div>
            
            {/* Floating Product Cards */}
            <div className="floating-card headphones">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80" alt="Headphones" />
                <div className="floating-info">
                    <h5>Wireless</h5>
                    <span>Headphones</span>
                </div>
            </div>
            
            <div className="floating-card bags">
                <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80" alt="Bags" />
                <div className="floating-info">
                    <h5>Designer Bags</h5>
                    <span>Collection</span>
                </div>
            </div>

            <div className="floating-card sneakers">
                <img src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=200&q=80" alt="Sneakers" />
                <div className="floating-info">
                    <h5>Sneakers</h5>
                    <span>Top Picks</span>
                </div>
            </div>

            <div className="trusted-badge">
               <div className="avatars">
                  <img src="https://i.pravatar.cc/40?u=1" alt="u1" />
                  <img src="https://i.pravatar.cc/40?u=2" alt="u2" />
                  <img src="https://i.pravatar.cc/40?u=3" alt="u3" />
               </div>
               <span>Trusted by 10,000+ happy customers</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container trending-section reveal delay-1">
        <div className="section-header-row">
          <h2 className="section-title-left">Trending Now <Sparkles size={20} className="inline-icon" /></h2>
          <button className="btn-view-all">View All <ArrowRight size={16} /></button>
        </div>
        
        {loading ? (
          <div className="loader-container"><div className="spinner"></div></div>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="features-footer reveal delay-2">
        <div className="container features-grid">
           <div className="feature-card">
              <Truck size={24} />
              <div>
                <h4>Free Delivery</h4>
                <p>Free shipping on all orders above ₹999</p>
              </div>
           </div>
           <div className="feature-card">
              <ShieldCheck size={24} />
              <div>
                <h4>Secure Payment</h4>
                <p>100% secure payment guarantee</p>
              </div>
           </div>
           <div className="feature-card">
              <Clock size={24} />
              <div>
                <h4>Easy Returns</h4>
                <p>30-day return policy for all products</p>
              </div>
           </div>
           <div className="feature-card">
              <Headphones size={24} />
              <div>
                <h4>24/7 Support</h4>
                <p>Dedicated support whenever you need</p>
              </div>
           </div>
        </div>
      </section>

      {recentlyViewed.length > 0 && (
        <section className="container" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
          <h2 className="section-title-left"><Clock size={24} /> Recently Viewed</h2>
          <div className="product-grid">
            {recentlyViewed.map(product => (
              <ProductCard key={`recent-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
