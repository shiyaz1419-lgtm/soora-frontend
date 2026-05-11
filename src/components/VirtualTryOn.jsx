import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Maximize, Move, Info } from 'lucide-react';
import './VirtualTryOn.css';

const VirtualTryOn = ({ product, isOpen, onClose }) => {
  const [userImage, setUserImage] = useState(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // Size fitting states
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [suggestedSize, setSuggestedSize] = useState(null);

  const containerRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUserImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (height && weight) {
      // Simple logic for size suggestion
      const bmi = weight / ((height / 100) ** 2);
      if (bmi < 18.5) setSuggestedSize('S');
      else if (bmi < 24.9) setSuggestedSize('M');
      else if (bmi < 29.9) setSuggestedSize('L');
      else setSuggestedSize('XL');
    }
  }, [height, weight]);

  if (!isOpen) return null;

  return (
    <div className="try-on-overlay">
      <div className="try-on-modal">
        <div className="try-on-header">
          <h2>Virtual Try-On <span className="beta-tag">AI Beta</span></h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="try-on-content">
          <div className="canvas-container" ref={containerRef} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
            {!userImage ? (
              <div className="upload-placeholder">
                <Upload size={48} />
                <p>Upload your photo to see how it fits</p>
                <input type="file" id="user-photo" hidden onChange={handleImageUpload} accept="image/*" />
                <label htmlFor="user-photo" className="btn-primary">Choose Photo</label>
                <p className="hint">Tip: Use a clear, full-body photo for best results.</p>
              </div>
            ) : (
              <div className="canvas-workspace">
                <img src={userImage} alt="User" className="user-bg" />
                <img 
                  src={product.imageUrl} 
                  alt="Product Overlay" 
                  className="product-overlay"
                  style={{ 
                    left: `${position.x}px`, 
                    top: `${position.y}px`,
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    cursor: isDragging ? 'grabbing' : 'grab'
                  }}
                  onMouseDown={handleMouseDown}
                />
                <div className="canvas-controls">
                    <button onClick={() => setScale(s => s + 0.1)}><Maximize size={18} /> Zoom In</button>
                    <button onClick={() => setScale(s => s - 0.1)}><Move size={18} /> Zoom Out</button>
                    <button onClick={() => setUserImage(null)}>Change Photo</button>
                </div>
              </div>
            )}
          </div>

          <div className="try-on-sidebar">
            <div className="sidebar-section">
              <h3><Info size={18} /> Fit Assistant</h3>
              <p>Enter your measurements for a personalized size suggestion.</p>
              <div className="input-group">
                <label>Height (cm)</label>
                <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175" />
              </div>
              <div className="input-group">
                <label>Weight (kg)</label>
                <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" />
              </div>
              
              {suggestedSize && (
                <div className="size-result">
                  <p>Recommended Size:</p>
                  <span className="size-badge">{suggestedSize}</span>
                </div>
              )}
            </div>

            <div className="sidebar-section">
              <h3>Instructions</h3>
              <ol className="instructions-list">
                <li>Upload your clear photo.</li>
                <li>Drag the product to position it.</li>
                <li>Use controls to adjust scale.</li>
              </ol>
            </div>
            
            <button className="btn-primary full-width" onClick={onClose}>
              Looks Good!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTryOn;
