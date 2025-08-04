import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CropRecommendationModal = ({ isOpen, onClose, onPredictionComplete }) => {
  const [formData, setFormData] = useState({
    N: '',
    P: '',
    K: '',
    pH: '',
    rainfall: '',
    temperature: ''
  });
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');

  // Check backend status on component mount
  useEffect(() => {
    if (isOpen) {
      checkBackendStatus();
    }
  }, [isOpen]);

  const checkBackendStatus = async () => {
    try {
      setBackendStatus('checking');
      const response = await axios.get('http://localhost:5000/api/model-status');
      if (response.data.success) {
        setBackendStatus('connected');
      } else {
        setBackendStatus('error');
      }
    } catch (error) {
      console.error('Backend not available:', error);
      setBackendStatus('error');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPredictions(null);

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      const response = await axios.post('http://localhost:5000/predict', formDataToSend);
      
      if (response.data.success) {
        setPredictions(response.data.recommendations);
        if (onPredictionComplete) {
          onPredictionComplete(response.data.recommendations);
        }
      } else {
        setError('Prediction failed. Please try again.');
      }
    } catch (error) {
      console.error('Prediction error:', error);
      setError('Failed to get predictions. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      N: '',
      P: '',
      K: '',
      pH: '',
      rainfall: '',
      temperature: ''
    });
    setPredictions(null);
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1050
    }}>
      <div className="modal-content" style={{
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '30px',
        maxWidth: '800px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative'
      }}>
        {/* Header */}
        <div className="modal-header" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          borderBottom: '1px solid #eee',
          paddingBottom: '15px'
        }}>
          <h3 style={{ margin: 0, color: '#2c3e50' }}>
            <i className="fas fa-seedling me-2" style={{ color: '#27ae60' }}></i>
            AI Crop Recommendation System
          </h3>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#7f8c8d'
            }}
          >
            ×
          </button>
        </div>

        {/* Backend Status */}
        <div className="backend-status" style={{ marginBottom: '20px' }}>
          {backendStatus === 'checking' && (
            <div className="alert alert-info">
              <i className="fas fa-spinner fa-spin me-2"></i>
              Checking backend connection...
            </div>
          )}
          {backendStatus === 'connected' && (
            <div className="alert alert-success">
              <i className="fas fa-check-circle me-2"></i>
              Backend connected successfully!
            </div>
          )}
          {backendStatus === 'error' && (
            <div className="alert alert-danger">
              <i className="fas fa-exclamation-triangle me-2"></i>
              Backend not available. Please ensure the Python server is running.
              <button 
                className="btn btn-sm btn-outline-primary ms-2"
                onClick={checkBackendStatus}
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Form */}
        {backendStatus === 'connected' && !predictions && (
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-leaf me-2"></i>
                  Nitrogen (N) - kg/ha
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="N"
                  value={formData.N}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="200"
                  step="0.1"
                  placeholder="e.g., 50"
                />
                <small className="text-muted">Range: 0-200 kg/ha</small>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-leaf me-2"></i>
                  Phosphorus (P) - kg/ha
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="P"
                  value={formData.P}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="200"
                  step="0.1"
                  placeholder="e.g., 30"
                />
                <small className="text-muted">Range: 0-200 kg/ha</small>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-leaf me-2"></i>
                  Potassium (K) - kg/ha
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="K"
                  value={formData.K}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="200"
                  step="0.1"
                  placeholder="e.g., 40"
                />
                <small className="text-muted">Range: 0-200 kg/ha</small>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-tint me-2"></i>
                  Soil pH
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="pH"
                  value={formData.pH}
                  onChange={handleInputChange}
                  required
                  min="3.5"
                  max="10"
                  step="0.1"
                  placeholder="e.g., 6.5"
                />
                <small className="text-muted">Range: 3.5-10</small>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-cloud-rain me-2"></i>
                  Rainfall - mm
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="rainfall"
                  value={formData.rainfall}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="3000"
                  step="1"
                  placeholder="e.g., 1000"
                />
                <small className="text-muted">Range: 0-3000 mm</small>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  <i className="fas fa-thermometer-half me-2"></i>
                  Temperature - °C
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="50"
                  step="0.1"
                  placeholder="e.g., 25"
                />
                <small className="text-muted">Range: 0-50°C</small>
              </div>
            </div>

            {error && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle me-2"></i>
                {error}
              </div>
            )}

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ minWidth: '120px' }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin me-2"></i>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic me-2"></i>
                    Get Recommendations
                  </>
                )}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={resetForm}
              >
                <i className="fas fa-refresh me-2"></i>
                Reset
              </button>
            </div>
          </form>
        )}

        {/* Results */}
        {predictions && (
          <div className="predictions-results">
            <h4 className="mb-3" style={{ color: '#27ae60' }}>
              <i className="fas fa-chart-line me-2"></i>
              Crop Recommendations
            </h4>
            
            <div className="row">
              {predictions.map((prediction, index) => (
                <div key={index} className="col-md-4 mb-3">
                  <div className="card h-100" style={{
                    border: index === 0 ? '2px solid #27ae60' : '1px solid #ddd',
                    backgroundColor: index === 0 ? '#f8fff8' : 'white'
                  }}>
                    <div className="card-header" style={{
                      backgroundColor: index === 0 ? '#27ae60' : '#f8f9fa',
                      color: index === 0 ? 'white' : '#333',
                      textAlign: 'center',
                      fontWeight: 'bold'
                    }}>
                      <i className="fas fa-trophy me-2"></i>
                      Rank #{index + 1}
                    </div>
                    <div className="card-body">
                      <h5 className="card-title text-center mb-3" style={{ 
                        color: index === 0 ? '#27ae60' : '#333',
                        textTransform: 'capitalize'
                      }}>
                        {prediction.crop_name}
                      </h5>
                      
                      <div className="prediction-details">
                        <div className="mb-2">
                          <strong>Confidence:</strong>
                          <span className={`badge ms-2 ${prediction.confidence >= 80 ? 'bg-success' : prediction.confidence >= 60 ? 'bg-warning' : 'bg-danger'}`}>
                            {prediction.confidence.toFixed(1)}%
                          </span>
                        </div>
                        
                        <div className="mb-2">
                          <strong>Yield:</strong>
                          <span className="text-success ms-2">
                            {prediction.predicted_yield_quintals_per_acre} quintals/acre
                          </span>
                        </div>
                        
                        <div className="mb-2">
                          <strong>Price:</strong>
                          <span className="text-primary ms-2">
                            ₹{prediction.predicted_price_rs_per_quintal}/quintal
                          </span>
                        </div>
                        
                        <div className="mb-2">
                          <strong>Revenue:</strong>
                          <span className="text-success ms-2">
                            ₹{prediction.estimated_revenue_per_acre}/acre
                          </span>
                        </div>
                        
                        <div className="mb-2">
                          <strong>Seasons:</strong>
                          <div className="mt-1">
                            {prediction.seasons.map((season, idx) => (
                              <span key={idx} className="badge bg-info me-1" style={{ textTransform: 'capitalize' }}>
                                {season}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 text-center">
              <button
                className="btn btn-outline-primary me-2"
                onClick={() => setPredictions(null)}
              >
                <i className="fas fa-arrow-left me-2"></i>
                New Prediction
              </button>
              <button
                className="btn btn-success"
                onClick={() => {
                  // Here you can add functionality to save or share the results
                  alert('Results saved successfully!');
                }}
              >
                <i className="fas fa-save me-2"></i>
                Save Results
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropRecommendationModal; 