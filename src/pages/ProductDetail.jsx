import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingBag, Check, Sparkles, Shirt } from 'lucide-react';
import Recommendations from '../components/Recommendations';
import VirtualTryOn from '../components/VirtualTryOn';
import SizePredictor from '../components/SizePredictor';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdded, setIsAdded] = useState(false);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [isSizePredictorOpen, setIsSizePredictorOpen] = useState(false);
  
  // Variations
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Navy');
  
  const sizes = ['S', 'M', 'L', 'XL'];
  const colors = [
    { name: 'Navy', hex: '#1e3a8a' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Black', hex: '#171717' },
    { name: 'Olive', hex: '#4d7c0f' }
  ];

  useEffect(() => {
    // Parse base ID in case it's a variant ID (e.g. "2-M-Navy" -> 2)
    const baseId = parseInt(id.toString().split('-')[0]);
    
    // Attempt backend fetch
    fetch(`http://localhost:8080/api/products/${baseId}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        // Fallback to searching mock list
        const mockData = [
          { id: 1, name: 'Minimalist Watch V2', price: 199.99, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviews: 243, bgColor: '#f1f5f9' },
          { id: 2, name: 'Urban Comfort Sneakers', price: 129.50, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' },
          { id: 3, name: 'Premium Wireless Headphones', price: 299.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
          { id: 4, name: 'Classic Leather Tote', price: 159.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80' },
          { id: 5, name: 'Pro Smart Watch Ultra', price: 349.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviews: 321, bgColor: '#f3f4f6' },
          { id: 6, name: 'Signature Denim Jacket', price: 110.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400&q=80' },
          { id: 7, name: 'Elegant Evening Dress', price: 245.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=400&q=80' },
          { id: 8, name: 'Classic White Oxford Shirt', price: 45.00, category: 'Men', imageUrl: '/oxford_shirt.png' },
          { id: 9, name: 'Tailored Chino Pants', price: 65.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=400&q=80' },
          { id: 10, name: 'Vintage Baseball Cap', price: 25.00, category: 'Men', imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80' },
          { id: 11, name: 'Casual Linen Shirt', price: 55.00, category: 'Men', imageUrl: '/linen_shirt.png' },
          { id: 12, name: 'Silk Blouse Shirt', price: 75.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=400&q=80' },
          { id: 13, name: 'High-Waisted Trousers', price: 85.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=400&q=80' },
          { id: 14, name: 'Sun Hat Wide Brim', price: 35.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1533055640609-24b498dfd74c?auto=format&fit=crop&w=400&q=80' },
          { id: 15, name: 'Floral Summer Top', price: 40.00, category: 'Women', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80' },
          { id: 16, name: '4K Action Camera', price: 199.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80' },
          { id: 17, name: 'Mechanical Keyboard', price: 125.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80' },
          { id: 18, name: 'Ergonomic Wireless Mouse', price: 45.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80' },
          { id: 19, name: 'Portable SSD 1TB', price: 110.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=400&q=80' }
        ];
        const found = mockData.find(p => p.id === baseId);
        setProduct(found);
        setLoading(false);

        // Update browsing history
        if (found) {
          const history = JSON.parse(localStorage.getItem('soora_browsing_history') || '[]');
          const updatedHistory = [found.id, ...history.filter(id => id !== found.id)].slice(0, 10);
          localStorage.setItem('soora_browsing_history', JSON.stringify(updatedHistory));
        }
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}><h2>Product not found.</h2></div>;
  }

  const isApparel = ['Men', 'Women', 'Apparel'].includes(product.category);

  // Hardcoded variant mapping to avoid background tint bleeding
  const variantImages = {
    2: {
        'Navy': 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80'
    },
    6: {
        'Navy': 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80'
    },
    7: {
        'Navy': 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80', 
        'Black': 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1515347619362-e6fd8bba1424?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=600&q=80'
    },
    8: {
        'Navy': 'https://images.unsplash.com/photo-1594938298596-eb5b6f5637ce?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
        'White': '/oxford_shirt.png',
        'Olive': 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80'
    },
    9: {
        'Navy': 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&w=600&q=80'
    },
    10: {
        'Navy': 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1576875962056-b0ff08149c71?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1521369909029-2afed882ba54?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1556306535-0f09a536f01f?auto=format&fit=crop&w=600&q=80'
    },
    11: {
        'Navy': 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
        'Olive': '/linen_shirt.png'
    },
    12: {
        'Navy': 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1602810319428-019690571b5b?auto=format&fit=crop&w=600&q=80'
    },
    13: {
        'Navy': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1624378440590-7f212ca3fd12?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1533659828870-95ee305cee3e?auto=format&fit=crop&w=600&q=80'
    },
    14: {
        'Navy': 'https://images.unsplash.com/photo-1581023777717-b0542ab7ce2e?auto=format&fit=crop&w=600&q=80',
        'Black': 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1533055640609-24b498dfd74c?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1520638023432-841fbc102e3b?auto=format&fit=crop&w=600&q=80'
    },
    15: {
        'Navy': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80', 
        'Black': 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=600&q=80',
        'White': 'https://images.unsplash.com/photo-1574341148892-e42bc5b4a1b0?auto=format&fit=crop&w=600&q=80',
        'Olive': 'https://images.unsplash.com/photo-1616782559551-7890e791e231?auto=format&fit=crop&w=600&q=80'
    }
  };

  const displayImage = isApparel && variantImages[product.id]?.[selectedColor] 
    ? variantImages[product.id][selectedColor] 
    : product.imageUrl;

  const handleAddToCart = () => {
    const variantId = isApparel ? `${product.id}-${selectedSize}-${selectedColor}` : product.id;
    const variantName = isApparel ? `${product.name} (${selectedSize}, ${selectedColor})` : product.name;
    
    addToCart({
      ...product,
      id: variantId,
      name: variantName,
    });
    
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="container product-detail-page">
      <button className="btn-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="detail-layout">
        <div className="detail-image-container">
          <img src={displayImage} alt={product.name} className="detail-image" />
        </div>
        
        <div className="detail-info">
          <p className="detail-category">{product.category}</p>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">₹{product.price.toFixed(2)}</p>

          <p className="detail-description">
            Experience premium quality with our {product.name}. Carefully crafted for maximum comfort and definitive styling. An essential addition to your daily rotation.
          </p>

          {isApparel && (
            <div className="variants-container">
              {/* Colors */}
              <div className="variant-section">
                <h4 className="variant-title">Color: <span className="variant-selected">{selectedColor}</span></h4>
                <div className="color-options">
                  {colors.map(color => (
                    <button 
                      key={color.name}
                      className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                    >
                      {selectedColor === color.name && <Check size={14} color={color.name === 'White' ? '#000' : '#fff'} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="variant-section" style={{ marginTop: '1.5rem' }}>
                <div className="size-header">
                  <h4 className="variant-title">Size</h4>
                  <button 
                    className="size-guide-link ai-predictor-link"
                    onClick={() => setIsSizePredictorOpen(true)}
                  >
                    <Sparkles size={14} /> Find My Size
                  </button>
                </div>
                <div className="size-options">
                  {sizes.map(size => (
                    <button 
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="detail-actions">
            <button 
              className={`btn-add-large ${isAdded ? 'added' : ''}`} 
              onClick={handleAddToCart}
              disabled={isAdded}
            >
              {isAdded ? (
                <><Check size={20} /> Added to Cart!</>
              ) : (
                <><ShoppingBag size={20} /> Add to Cart</>
              )}
            </button>
            
            {isApparel && (
              <button 
                className="btn-try-on" 
                onClick={() => setIsTryOnOpen(true)}
              >
                <Shirt size={20} /> Virtual Try-On
              </button>
            )}
          </div>
          
          <div className="shipping-info">
            <p><strong>Free Delivery</strong> on orders over ₹1000</p>
            <p><strong>30-Day Returns</strong> guaranteed</p>
          </div>
        </div>
      </div>

      {/* AI Recommendation Section */}
      <div className="ai-insight-banner">
        <Sparkles className="sparkle-icon" size={24} />
        <p>Our AI suggests this {product.category.toLowerCase()} item matches your minimalist style preference.</p>
      </div>

      <Recommendations category={product.category} currentProductId={product.id} />
      
      <VirtualTryOn 
        product={product} 
        isOpen={isTryOnOpen} 
        onClose={() => setIsTryOnOpen(false)} 
      />

      <SizePredictor 
        product={product}
        isOpen={isSizePredictorOpen}
        onClose={() => setIsSizePredictorOpen(false)}
        onSelectSize={(size) => setSelectedSize(size)}
      />
    </div>
  );
};

export default ProductDetail;
