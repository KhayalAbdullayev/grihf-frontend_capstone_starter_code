import React, { useState } from 'react';
import axios from 'axios';

const AppointmentFormIC = ({ doctor, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.phoneNumber) {
      setError('All fields are required');
      return;
    }

    try {
      // API call for instant consultation
      const consultationData = {
        doctorId: doctor.id,
        doctorName: doctor.name,
        name: formData.name,
        phoneNumber: formData.phoneNumber,
        type: 'instant_consultation'
      };

      const response = await axios.post('http://localhost:5000/api/instant-consultation', consultationData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authtoken')}`
        }
      });

      if (response.data.success) {
        onSuccess();
        alert('Instant consultation requested successfully! The doctor will contact you shortly.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request consultation. Please try again.');
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Instant Consultation with {doctor.name}</h2>
      
      {error && (
        <div style={{
          backgroundColor: '#dc3545',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '15px'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Patient Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter patient name"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary">
            Request Consultation
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentFormIC;
