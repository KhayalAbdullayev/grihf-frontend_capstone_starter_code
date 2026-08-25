import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Notification from './components/Notification/Notification';
import Sign_Up from './components/Sign_Up/Sign_Up';
import Login from './components/Login/Login';
import FindDoctorSearch from './components/FindDoctorSearch/FindDoctorSearch';
import DoctorCard from './components/DoctorCard/DoctorCard';
import GiveReviews from './components/GiveReviews/GiveReviews';
import ProfileCard from './components/ProfileCard/ProfileCard';

// Sample doctor data (in production, this would come from an API)
const sampleDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    experience: 15,
    rating: 4.8,
    location: 'New York Medical Center'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Dermatology',
    experience: 10,
    rating: 4.6,
    location: 'Skin Care Clinic'
  },
  {
    id: 3,
    name: 'Dr. Emily Williams',
    specialty: 'Neurology',
    experience: 12,
    rating: 4.9,
    location: 'Brain Health Institute'
  },
  {
    id: 4,
    name: 'Dr. James Anderson',
    specialty: 'Orthopedics',
    experience: 20,
    rating: 4.7,
    location: 'Sports Medicine Center'
  },
  {
    id: 5,
    name: 'Dr. Lisa Brown',
    specialty: 'Pediatrics',
    experience: 8,
    rating: 4.9,
    location: 'Children\'s Hospital'
  },
  {
    id: 6,
    name: 'Dr. Robert Davis',
    specialty: 'General Medicine',
    experience: 25,
    rating: 4.5,
    location: 'Community Health Center'
  }
];

function App() {
  const [filteredDoctors, setFilteredDoctors] = useState(sampleDoctors);

  const Home = () => (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#007bff' }}>
          Welcome to StayHealthy
        </h1>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '40px' }}>
          Your trusted partner for online medical appointments and healthcare services
        </p>
      </div>

      <FindDoctorSearch 
        doctors={sampleDoctors} 
        onFilter={setFilteredDoctors}
      />

      <h2 style={{ marginBottom: '20px' }}>Available Doctors</h2>
      <div style={{ display: 'grid', gap: '20px' }}>
        {filteredDoctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );

  const Appointments = () => {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    
    return (
      <div className="container">
        <h1 style={{ marginBottom: '30px' }}>My Appointments</h1>
        
        {appointments.length === 0 ? (
          <div className="card">
            <p>No appointments scheduled yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '20px' }}>
            {appointments.map((appointment, index) => (
              <div key={index} className="card">
                <h3>{appointment.doctorName}</h3>
                <p><strong>Patient:</strong> {appointment.patientName}</p>
                <p><strong>Phone:</strong> {appointment.phoneNumber}</p>
                {appointment.date && (
                  <p><strong>Date:</strong> {appointment.date}</p>
                )}
                {appointment.timeSlot && (
                  <p><strong>Time:</strong> {appointment.timeSlot}</p>
                )}
                {appointment.type === 'instant_consultation' && (
                  <p><strong>Type:</strong> Instant Consultation</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const Reviews = () => (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>Reviews</h1>
      <GiveReviews doctorId={1} />
    </div>
  );

  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Notification />
        <Navbar />
        
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Sign_Up />} />
            <Route path="/login" element={<Login />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/profile" element={<ProfileCard />} />
          </Routes>
        </main>

        <footer style={{
          backgroundColor: '#333',
          color: 'white',
          textAlign: 'center',
          padding: '20px',
          marginTop: '40px'
        }}>
          <p>&copy; 2024 StayHealthy. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
