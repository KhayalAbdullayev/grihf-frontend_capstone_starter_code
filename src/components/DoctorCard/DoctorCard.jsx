import React, { useState } from 'react';
import AppointmentForm from '../AppointmentForm/AppointmentForm';
import AppointmentFormIC from '../AppointmentFormIC/AppointmentFormIC';

const DoctorCard = ({ doctor }) => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showICModal, setShowICModal] = useState(false);
  const [hasAppointment, setHasAppointment] = useState(false);

  const handleBookAppointment = () => {
    setShowBookingModal(true);
  };

  const handleInstantConsultation = () => {
    setShowICModal(true);
  };

  const handleCancelAppointment = () => {
    // Remove appointment from localStorage
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const updatedAppointments = appointments.filter(
      app => app.doctorId !== doctor.id
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    
    setHasAppointment(false);
    alert('Appointment cancelled successfully');
  };

  const handleBookingSuccess = () => {
    setShowBookingModal(false);
    setHasAppointment(true);
  };

  const handleICSuccess = () => {
    setShowICModal(false);
  };

  return (
    <div className="card" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
      <div style={{
        width: '100px',
        height: '100px',
        backgroundColor: '#e0e0e0',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '40px',
        color: '#666'
      }}>
        {doctor.name.charAt(0)}
      </div>

      <div style={{ flex: 1 }}>
        <h3>{doctor.name}</h3>
        <p style={{ color: '#666', marginBottom: '10px' }}>{doctor.specialty}</p>
        
        <div style={{ marginBottom: '15px' }}>
          <p><strong>Experience:</strong> {doctor.experience} years</p>
          <p><strong>Rating:</strong> {doctor.rating} ⭐</p>
          <p><strong>Location:</strong> {doctor.location}</p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {!hasAppointment ? (
            <>
              <button 
                className="btn btn-primary"
                onClick={handleBookAppointment}
              >
                Book Appointment
              </button>
              <button 
                className="btn btn-secondary"
                onClick={handleInstantConsultation}
              >
                Instant Consultation
              </button>
            </>
          ) : (
            <button 
              className="btn btn-danger"
              onClick={handleCancelAppointment}
            >
              Cancel Appointment
            </button>
          )}
        </div>
      </div>

      {showBookingModal && (
        <div className="modal" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <AppointmentForm 
              doctor={doctor}
              onClose={() => setShowBookingModal(false)}
              onSuccess={handleBookingSuccess}
            />
          </div>
        </div>
      )}

      {showICModal && (
        <div className="modal" onClick={() => setShowICModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <AppointmentFormIC 
              doctor={doctor}
              onClose={() => setShowICModal(false)}
              onSuccess={handleICSuccess}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCard;
