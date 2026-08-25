import React, { useState, useEffect } from 'react';

const Notification = () => {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Check for active appointments in localStorage
    const checkAppointments = () => {
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const today = new Date();
      
      // Find appointments within the next 24 hours
      const upcomingAppointments = appointments.filter(appointment => {
        const appointmentDate = new Date(appointment.date);
        const timeDiff = appointmentDate - today;
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        
        return hoursDiff > 0 && hoursDiff <= 24;
      });

      if (upcomingAppointments.length > 0) {
        setNotification({
          type: 'info',
          message: `You have ${upcomingAppointments.length} upcoming appointment(s) in the next 24 hours.`
        });
      }
    };

    checkAppointments();
    
    // Check every 5 minutes
    const interval = setInterval(checkAppointments, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    setNotification(null);
  };

  if (!notification) return null;

  return (
    <div className={`notification ${notification.type}`}>
      <span>{notification.message}</span>
      <button 
        onClick={handleClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          marginLeft: '10px',
          cursor: 'pointer',
          fontSize: '18px'
        }}
      >
        ×
      </button>
    </div>
  );
};

export default Notification;
