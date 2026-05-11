import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const Recommendations = ({ category, currentProductId }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all products to filter recommendations
    // In a real app, this would be a filtered API call
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        // Filter by category and exclude current product
        const filtered = data
          .filter(p => p.category === category && p.id !== currentProductId)
          .slice(0, 4);
        setRecommendations(filtered);
        setLoading(false);
      })
      .catch(() => {
        // Fallback mock data
        const mockData = [
          { id: 1, name: 'Minimalist Watch V2', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80' },
          { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' },
          { id: 3, name: 'Premium Wireless Headphones', price: 299.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
          { id: 4, name: 'Classic Leather Tote', price: 159.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80' },
          { id: 5, name: 'Smart Home Speaker', price: 89.99, category: 'Electronics', imageUrl: '/smart_home_speaker.png' },
          { id: 6, name: 'Signature Denim Jacket', price: 110.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400&q=80' },
          { id: 7, name: 'Elegant Evening Dress', price: 245.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=400&q=80' },
          { id: 8, name: 'Classic White Oxford Shirt', price: 45.00, category: 'Men', imageUrl: '/oxford_shirt.png' }
        ];
        
        const filtered = mockData
          .filter(p => p.category === category && p.id !== parseInt(currentProductId))
          .slice(0, 4);
        
        // If not enough recommendations in same category, show some trending ones
        if (filtered.length < 4) {
            const extra = mockData.filter(p => p.category !== category && p.id !== parseInt(currentProductId)).slice(0, 4 - filtered.length);
            setRecommendations([...filtered, ...extra]);
        } else {
            setRecommendations(filtered);
        }
        setLoading(false);
      });

    // Load recently viewed from localStorage
    const history = JSON.parse(localStorage.getItem('soora_browsing_history') || '[]');
    // Filter out current product and get full product details for these IDs
    // For simplicity, we'll just use the mock data to find them
    const mockFullData = [
        { id: 1, name: 'Minimalist Watch V2', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80' },
        { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' },
        { id: 3, name: 'Premium Wireless Headphones', price: 299.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
        { id: 4, name: 'Classic Leather Tote', price: 159.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80' },
        { id: 5, name: 'Smart Home Speaker', price: 89.99, category: 'Electronics', imageUrl: '/smart_home_speaker.png' },
        { id: 6, name: 'Signature Denim Jacket', price: 110.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400&q=80' },
        { id: 7, name: 'Elegant Evening Dress', price: 245.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=400&q=80' },
        { id: 8, name: 'Classic White Oxford Shirt', price: 45.00, category: 'Men', imageUrl: '/oxford_shirt.png' }
    ];
    
    const recentlyViewedProducts = history
        .filter(id => id !== parseInt(currentProductId))
        .map(id => mockFullData.find(p => p.id === id))
        .filter(Boolean)
        .slice(0, 4);
    
    setRecentlyViewed(recentlyViewedProducts);

  }, [category, currentProductId]);

  if (loading) return null;

  return (
    <div className="recommendations-container" style={{ marginTop: '4rem' }}>
      {recommendations.length > 0 && (
        <section>
          <h2 className="section-title">You May Also Like</h2>
          <div className="product-grid">
            {recommendations.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section style={{ marginTop: '4rem' }}>
          <h2 className="section-title">Recently Viewed</h2>
          <div className="product-grid">
            {recentlyViewed.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Recommendations;
