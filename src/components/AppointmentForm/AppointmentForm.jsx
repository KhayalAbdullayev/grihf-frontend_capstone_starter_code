import React, { useState } from 'react';
import axios from 'axios';

const AppointmentForm = ({ doctor, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    phoneNumber: '',
    date: '',
    timeSlot: ''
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
    if (!formData.patientName || !formData.phoneNumber || !formData.date || !formData.timeSlot) {
      setError('All fields are required');
      return;
    }

    try {
      // API call to book appointment
      const appointmentData = {
        doctorId: doctor.id,
        doctorName: doctor.name,
        ...formData
      };

      const response = await axios.post('http://localhost:5000/api/appointments', appointmentData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authtoken')}`
        }
      });

      if (response.data.success) {
        // Save to localStorage
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        appointments.push({
          ...appointmentData,
          id: response.data.appointmentId
        });
        localStorage.setItem('appointments', JSON.stringify(appointments));

        onSuccess();
        alert('Appointment booked successfully!');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment. Please try again.');
    }
  };

  // Generate time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM',
    '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Book Appointment with {doctor.name}</h2>
      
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
            name="patientName"
            value={formData.patientName}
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

        <div className="form-group">
          <label>Date of Appointment</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>Time Slot</label>
          <select
            name="timeSlot"
            value={formData.timeSlot}
            onChange={handleChange}
            required
          >
            <option value="">Select a time slot</option>
            {timeSlots.map(slot => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary">
            Confirm Booking
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentForm;
