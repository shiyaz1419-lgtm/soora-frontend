import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, Sparkles, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import HorizontalProductCard from '../components/HorizontalProductCard';

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewType, setViewType] = useState('list');
  const [activeSubCat, setActiveSubCat] = useState('All');

  const subCats = {
    men: ['All', 'T-Shirts', 'Shirts', 'Jackets', 'Shoes', 'Accessories', 'Jeans', 'Hoodies'],
    women: ['All', 'Dresses', 'Handbags', 'Heels', 'Accessories', 'Skincare', 'Jackets', 'Casual Wear', 'Premium Wear'],
    electronics: ['All', 'Smartphones', 'Laptops', 'Audio', 'Watches', 'Gaming', 'Accessories']
  };

  const currentSubCats = subCats[category.toLowerCase()] || ['All'];

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(p => p.category.toLowerCase() === category.toLowerCase());
        setProducts(filtered);
        setLoading(false);
      })
      .catch(() => {
        const allMockData = [
          // Men
          { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', subCategory: 'Shoes', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', bgColor: '#fee2e2' },
          { id: 6, name: 'Signature Denim Jacket', price: 110.00, category: 'Men', subCategory: 'Jackets', imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400&q=80', bgColor: '#f1f5f9' },
          { id: 8, name: 'Classic White Oxford Shirt', price: 125.00, category: 'Men', subCategory: 'Shirts', imageUrl: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 40, name: 'Premium Cotton T-Shirt', price: 45.00, category: 'Men', subCategory: 'T-Shirts', imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 41, name: 'Graphic Urban Tee', price: 39.00, category: 'Men', subCategory: 'T-Shirts', imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 42, name: 'Slim Fit Dark Jeans', price: 89.00, category: 'Men', subCategory: 'Jeans', imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 43, name: 'Tech Fleece Hoodie', price: 79.00, category: 'Men', subCategory: 'Hoodies', imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 46, name: 'Minimalist Leather Wallet', price: 55.00, category: 'Men', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 47, name: 'Aviation Polarized Sunglasses', price: 145.00, category: 'Men', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1511499767390-90342f16b117?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 54, name: 'Winter Tech Parka', price: 299.00, category: 'Men', subCategory: 'Jackets', imageUrl: 'https://images.unsplash.com/photo-1539533397358-a06f92eaa043?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 55, name: 'Urban Bomber Jacket', price: 120.00, category: 'Men', subCategory: 'Jackets', imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          
          // Women
          { id: 4, name: 'Classic Leather Tote', price: 159.00, category: 'Women', subCategory: 'Handbags', imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 7, name: 'Elegant Evening Dress', price: 245.00, category: 'Women', subCategory: 'Dresses', imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=400&q=80', bgColor: '#fdf4ff' },
          { id: 21, name: 'Crystal Stiletto Heels', price: 185.00, category: 'Women', subCategory: 'Heels', imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80', bgColor: '#faf5ff' },
          { id: 44, name: 'Summer Floral Dress', price: 120.00, category: 'Women', subCategory: 'Dresses', imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 45, name: 'Designer Crossbody Bag', price: 210.00, category: 'Women', subCategory: 'Handbags', imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80', bgColor: '#fdf4ff' },
          { id: 22, name: 'Luxury Gold Necklace', price: 450.00, category: 'Women', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a18b5ce31f2?auto=format&fit=crop&w=600&q=80', bgColor: '#fff7ed' },
          { id: 48, name: 'Silk Floral Scarf', price: 65.00, category: 'Women', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=600&q=80', bgColor: '#fdf4ff' },
          { id: 51, name: 'Hydrating Glow Serum', price: 85.00, category: 'Women', subCategory: 'Skincare', imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 52, name: 'Premium Night Repair Cream', price: 120.00, category: 'Women', subCategory: 'Skincare', imageUrl: 'https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?auto=format&fit=crop&w=600&q=80', bgColor: '#fdf4ff' },
          { id: 53, name: 'Refreshing Rose Water Toner', price: 45.00, category: 'Women', subCategory: 'Skincare', imageUrl: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 56, name: 'Premium Wool Trench Coat', price: 350.00, category: 'Women', subCategory: 'Jackets', imageUrl: 'https://images.unsplash.com/photo-1520975954732-3cdd22165a3e?auto=format&fit=crop&w=600&q=80', bgColor: '#fdf4ff' },
          { id: 57, name: 'Sleek Leather Moto Jacket', price: 199.00, category: 'Women', subCategory: 'Jackets', imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 58, name: 'Everyday Linen Shirt', price: 75.00, category: 'Women', subCategory: 'Casual Wear', imageUrl: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=600&q=80', bgColor: '#fdf4ff' },
          { id: 59, name: 'High-Waisted Relaxed Jeans', price: 95.00, category: 'Women', subCategory: 'Casual Wear', imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
          { id: 60, name: 'Silk Couture Evening Gown', price: 899.00, category: 'Women', subCategory: 'Premium Wear', imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80', bgColor: '#fdf4ff' },
          { id: 61, name: 'Designer Velvet Blazer', price: 450.00, category: 'Women', subCategory: 'Premium Wear', imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80', bgColor: '#fff1f2' },
,
          
          // Electronics
          { id: 3, name: 'Premium Wireless Headphones', price: 299.00, category: 'Electronics', subCategory: 'Audio', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', bgColor: '#fef9c3' },
          { id: 5, name: 'Pro Smart Watch Ultra', price: 349.99, category: 'Electronics', subCategory: 'Watches', imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80', bgColor: '#f3f4f6' },
          { id: 30, name: '34" Curved Gaming Monitor', price: 549.00, category: 'Electronics', subCategory: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 31, name: 'Foldable Smartphone Z', price: 1799.00, category: 'Electronics', subCategory: 'Smartphones', imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 49, name: 'USB-C Fast Charger 65W', price: 49.00, category: 'Electronics', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80', bgColor: '#f1f5f9' },
          { id: 50, name: 'Sleek Laptop Sleeve', price: 35.00, category: 'Electronics', subCategory: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1544385311-3c5b51b5edff?auto=format&fit=crop&w=600&q=80', bgColor: '#f8fafc' },
          { id: 62, name: 'Ultra-Slim MacBook Pro', price: 2499.00, category: 'Electronics', subCategory: 'Laptops', imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80', bgColor: '#f1f5f9' },
          { id: 63, name: 'ZenBook Pro Duo 2026', price: 1899.00, category: 'Electronics', subCategory: 'Laptops', imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80', bgColor: '#f8fafc' },
          { id: 64, name: 'Gaming Beast RTX 5090', price: 3499.00, category: 'Electronics', subCategory: 'Laptops', imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80', bgColor: '#f1f5f9' },
        ];
        
        const mockFiltered = allMockData.filter(p => p.category.toLowerCase() === category.toLowerCase());
        setProducts(mockFiltered);
        setLoading(false);
      });
  }, [category]);

  const title = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';

  // Filter products based on sub-category pill
  const filteredProducts = activeSubCat === 'All' 
    ? products 
    : products.filter(p => p.subCategory === activeSubCat);

  const renderHero = () => {
    // ... logic remains same
    if (category.toLowerCase() === 'men') {
      return (
        <section className="category-hero-section reveal">
          <div className="container category-hero-container">
            <div className="category-hero-content">
              <div className="premium-badge-alt">
                <Sparkles size={14} /> New Season 2026
              </div>
              <h1>Men Collection</h1>
              <p>Experience the intersection of luxury and functionality. Our Men's collection is curated for the modern gentleman.</p>
              <div className="hero-stats-mini">
                <span><strong>50+</strong> Items</span>
                <span className="sep"></span>
                <span><strong>20+</strong> Brands</span>
              </div>
            </div>
            <div className="category-hero-visual">
                <div className="hero-model-bg">
                    <img src="https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=800&q=80" alt="Men Model" />
                </div>
                <div className="mini-floating-card top-left">
                   <img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=200&q=80" alt="Suit" />
                </div>
                <div className="mini-floating-card bottom-right">
                   <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=200&q=80" alt="Shoes" />
                </div>
            </div>
          </div>
        </section>
      );
    } else if (category.toLowerCase() === 'women') {
      return (
        <section className="category-hero-section women-theme reveal">
          <div className="container category-hero-container">
            <div className="category-hero-content">
              <div className="premium-badge-alt women-badge">
                <Sparkles size={14} /> Spring Luxury 2026
              </div>
              <h1>Women Collection</h1>
              <p>Discover a world of elegance, beauty, and premium fashion. Designed for the woman who defines her own style with grace.</p>
              <div className="hero-stats-mini">
                <span><strong>80+</strong> Designs</span>
                <span className="sep"></span>
                <span><strong>15+</strong> Exclusive Brands</span>
              </div>
            </div>
            <div className="category-hero-visual">
                <div className="hero-model-bg women-model">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80" alt="Women Model" />
                </div>
                <div className="mini-floating-card top-left pink-glow">
                   <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80" alt="Handbag" />
                </div>
                <div className="mini-floating-card bottom-right lavender-glow">
                   <img src="/jewelry_hero.png" alt="Jewelry" />
                </div>
            </div>
          </div>
        </section>
      );
    } else if (category.toLowerCase() === 'electronics') {
      return (
        <section className="category-hero-section electronics-theme reveal">
          <div className="container category-hero-container">
            <div className="category-hero-content">
              <div className="premium-badge-alt electronics-badge">
                <Sparkles size={14} /> Next-Gen Tech 2026
              </div>
              <h1>Electronics</h1>
              <p>Step into the future with our curated selection of high-performance gadgets, smart home solutions, and cutting-edge personal technology.</p>
              <div className="hero-stats-mini">
                <span><strong>120+</strong> Gadgets</span>
                <span className="sep"></span>
                <span><strong>30+</strong> Tech Brands</span>
              </div>
            </div>
            <div className="category-hero-visual">
                <div className="hero-model-bg electronics-model">
                    <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" alt="Tech Setup" />
                </div>
                <div className="mini-floating-card top-left cyan-glow">
                    <img src="/smartwatch_hero.png" alt="Smart Watch" />
                </div>
                <div className="mini-floating-card bottom-right blue-glow">
                   <img src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=200&q=80" alt="Laptop" />
                </div>
            </div>
          </div>
        </section>
      );
    }
    return null;
  };

  return (
    <div className={`category-page-wrapper ${category.toLowerCase()}-page`}>
      {renderHero()}

      <div className="container category-main">
        <div className="category-controls-row reveal delay-1">
          <div className="category-filters-pills">
            {currentSubCats.map(sub => (
              <button 
                key={sub} 
                className={`filter-pill ${activeSubCat === sub ? 'active' : ''}`}
                onClick={() => setActiveSubCat(sub)}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="layout-controls">
            <div className="sort-box">
              <SlidersHorizontal size={16} />
              <select className="sort-select">
                <option>Sort by: Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
              </select>
            </div>
            <div className="view-toggles">
               <button className={`view-btn ${viewType === 'grid' ? 'active' : ''}`} onClick={() => setViewType('grid')}><LayoutGrid size={18} /></button>
               <button className={`view-btn ${viewType === 'list' ? 'active' : ''}`} onClick={() => setViewType('list')}><List size={18} /></button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loader-container">
            <div className="spinner"></div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className={viewType === 'grid' ? 'product-grid' : 'horizontal-product-list'}>
            {filteredProducts.map(product => (
              viewType === 'grid' ? (
                <ProductCard key={product.id} product={product} />
              ) : (
                <HorizontalProductCard key={product.id} product={product} />
              )
            ))}
          </div>
        ) : (
          <div className="no-results-box">
            <div className="no-results-icon">?</div>
            <h3>No products found in {title}</h3>
            <p>Try clearing your filters or exploring another collection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
