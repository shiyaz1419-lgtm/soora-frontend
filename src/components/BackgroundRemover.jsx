import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, CheckCircle, Download, Trash2, Sparkles, Wand2 } from 'lucide-react';
import './BackgroundRemover.css';

const BackgroundRemover = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target.result);
        setIsDone(false);
        setProgress(0);
      };
      reader.readAsDataURL(file);
    }
  };

  const startRemoval = () => {
    if (!selectedImage) return;
    
    setIsProcessing(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsProcessing(false);
          setIsDone(true);
        }, 500);
      }
      setProgress(currentProgress);
    }, 300);
  };

  const reset = () => {
    setSelectedImage(null);
    setIsDone(false);
    setProgress(0);
  };

  return (
    <div className="bg-remover-container">
      <div className="admin-header">
        <div className="admin-badge">
            <Wand2 size={16} /> AI Studio
        </div>
        <h1>Background Remover</h1>
        <p>Enhance product photos with AI-powered background extraction for a professional catalog look.</p>
      </div>

      <div className="remover-workspace">
        {!selectedImage ? (
          <div className="upload-zone" onClick={() => fileInputRef.current.click()}>
            <div className="upload-box">
              <div className="icon-circle">
                <Upload size={32} />
              </div>
              <h3>Upload Product Image</h3>
              <p>Drag and drop or click to browse</p>
              <span className="file-hint">Supports JPG, PNG, WEBP</span>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              hidden 
              accept="image/*" 
            />
          </div>
        ) : (
          <div className="processing-zone">
            <div className="image-comparison">
              <div className="image-wrapper original">
                <img src={selectedImage} alt="Original" />
                <div className="label">Original</div>
              </div>
              
              <div className={`image-wrapper result ${isDone ? 'done' : ''}`}>
                {isProcessing && (
                   <div className="scanning-line"></div>
                )}
                <img 
                  src={selectedImage} 
                  alt="Result" 
                  className={isDone ? 'transparent-bg' : ''}
                />
                <div className="label">{isDone ? 'Clean Result' : 'Processing...'}</div>
                
                {isProcessing && (
                  <div className="process-overlay">
                    <div className="progress-circle">
                      <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle" style={{ strokeDasharray: `${progress}, 100` }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <text x="18" y="20.35" className="percentage">{Math.round(progress)}%</text>
                      </svg>
                    </div>
                    <p>AI is removing background layers...</p>
                  </div>
                )}
              </div>
            </div>

            <div className="action-bar">
              {!isProcessing && !isDone && (
                <button className="btn-process" onClick={startRemoval}>
                  <Sparkles size={20} /> Remove Background
                </button>
              )}
              
              {isDone && (
                <div className="done-actions">
                  <button className="btn-download">
                    <Download size={20} /> Download HD
                  </button>
                  <button className="btn-secondary" onClick={reset}>
                    <Trash2 size={20} /> Reset
                  </button>
                </div>
              )}
              
              {!isProcessing && (
                <button className="btn-cancel" onClick={reset}>Cancel</button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="benefits-grid">
        <div className="benefit-card">
          <CheckCircle className="text-success" size={24} />
          <h3>Professionalism</h3>
          <p>Standardized white backgrounds increase customer trust and conversion rates.</p>
        </div>
        <div className="benefit-card">
          <CheckCircle className="text-success" size={24} />
          <h3>Consistency</h3>
          <p>Ensure all catalog images have a uniform look regardless of source.</p>
        </div>
        <div className="benefit-card">
          <CheckCircle className="text-success" size={24} />
          <h3>Focus</h3>
          <p>Removing busy backgrounds keeps the customer's eyes strictly on your product.</p>
        </div>
      </div>
    </div>
  );
};

export default BackgroundRemover;
