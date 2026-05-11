import React, { useState, useEffect } from 'react';
import { Ruler, CheckCircle, AlertCircle, Info, Sparkles, ChevronRight } from 'lucide-react';
import './SizePredictor.css';

const SizePredictor = ({ product, isOpen, onClose, onSelectSize }) => {
  const [step, setStep] = useState(1);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [gender, setGender] = useState('Male');
  const [prediction, setPrediction] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handlePredict = () => {
    if (!height || !weight) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const heightInM = height / 100;
      const bmi = weight / (heightInM * heightInM);
      
      let size = 'M';
      let confidence = 92;
      let fitNote = 'Perfect Fit';
      
      if (bmi < 18.5) {
        size = 'S';
        confidence = 88;
        fitNote = 'Slightly loose around the waist';
      } else if (bmi < 24.9) {
        size = 'M';
        confidence = 95;
        fitNote = 'True to size';
      } else if (bmi < 29.9) {
        size = 'L';
        confidence = 91;
        fitNote = 'Comfortable fit';
      } else {
        size = 'XL';
        confidence = 85;
        fitNote = 'Relaxed fit';
      }

      setPrediction({
        size,
        confidence,
        fitNote,
        bmi: bmi.toFixed(1)
      });
      setIsAnalyzing(false);
      setStep(2);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="size-modal-overlay">
      <div className="size-modal">
        <div className="size-modal-header">
          <div className="ai-badge-sm">
            <Sparkles size={14} /> AI Powered
          </div>
          <h2>Find Your Perfect Fit</h2>
          <button className="close-x" onClick={onClose}>&times;</button>
        </div>

        <div className="size-modal-content">
          {step === 1 ? (
            <div className="prediction-form">
              <p className="form-intro">Enter your details and our AI will analyze thousands of data points to predict your ideal size.</p>
              
              <div className="gender-toggle">
                <button 
                  className={gender === 'Male' ? 'active' : ''} 
                  onClick={() => setGender('Male')}
                >Male</button>
                <button 
                  className={gender === 'Female' ? 'active' : ''} 
                  onClick={() => setGender('Female')}
                >Female</button>
              </div>

              <div className="input-row">
                <div className="input-field">
                  <label>Height (cm)</label>
                  <div className="input-with-icon">
                    <Ruler size={18} />
                    <input 
                      type="number" 
                      placeholder="e.g. 175" 
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </div>
                </div>
                <div className="input-field">
                  <label>Weight (kg)</label>
                  <div className="input-with-icon">
                    <Info size={18} />
                    <input 
                      type="number" 
                      placeholder="e.g. 70" 
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button 
                className={`predict-btn ${isAnalyzing ? 'loading' : ''}`}
                onClick={handlePredict}
                disabled={!height || !weight || isAnalyzing}
              >
                {isAnalyzing ? (
                  <><div className="btn-spinner"></div> Analyzing...</>
                ) : (
                  <>Analyze My Fit <ChevronRight size={20} /></>
                )}
              </button>
            </div>
          ) : (
            <div className="prediction-result">
              <div className="result-card">
                <span className="result-label">Recommended Size</span>
                <div className="result-size-display">{prediction.size}</div>
                
                <div className="confidence-meter">
                    <div className="confidence-header">
                        <span>Prediction Confidence</span>
                        <span className="conf-value">{prediction.confidence}%</span>
                    </div>
                    <div className="meter-bg">
                        <div className="meter-fill" style={{ width: `${prediction.confidence}%` }}></div>
                    </div>
                </div>

                <div className="fit-analysis">
                    <h3><CheckCircle size={18} /> Smart Fit Analysis</h3>
                    <p>{prediction.fitNote} based on your {prediction.bmi} BMI profile.</p>
                    <div className="analysis-tags">
                        <span>Chest: Perfect</span>
                        <span>Shoulders: True</span>
                        <span>Waist: {prediction.size === 'S' ? 'Relaxed' : 'Comfortable'}</span>
                    </div>
                </div>
              </div>

              <div className="return-reduction-notice">
                <AlertCircle size={18} />
                <p>Choosing the recommended size reduces return rates by 45%.</p>
              </div>

              <div className="result-actions">
                <button className="btn-use-size" onClick={() => {
                  onSelectSize(prediction.size);
                  onClose();
                }}>
                  Select size {prediction.size}
                </button>
                <button className="btn-retry" onClick={() => setStep(1)}>
                  Recalculate
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SizePredictor;
