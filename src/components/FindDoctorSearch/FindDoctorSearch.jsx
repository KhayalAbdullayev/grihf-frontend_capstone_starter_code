import React, { useState } from 'react';

const FindDoctorSearch = ({ doctors, onFilter }) => {
  const [specialty, setSpecialty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const specialties = [
    'All',
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'General Medicine',
    'Psychiatry'
  ];

  const handleSpecialtyChange = (e) => {
    const selectedSpecialty = e.target.value;
    setSpecialty(selectedSpecialty);
    filterDoctors(selectedSpecialty, searchTerm);
  };

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    filterDoctors(specialty, term);
  };

  const filterDoctors = (selectedSpecialty, term) => {
    let filtered = doctors;

    // Filter by specialty
    if (selectedSpecialty && selectedSpecialty !== 'All') {
      filtered = filtered.filter(doctor => 
        doctor.specialty === selectedSpecialty
      );
    }

    // Filter by search term (name or specialty)
    if (term) {
      const lowerTerm = term.toLowerCase();
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(lowerTerm) ||
        doctor.specialty.toLowerCase().includes(lowerTerm)
      );
    }

    onFilter(filtered);
  };

  return (
    <div className="card" style={{ marginBottom: '30px' }}>
      <h3 style={{ marginBottom: '20px' }}>Find a Doctor</h3>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
          <label>Specialty</label>
          <select
            value={specialty}
            onChange={handleSpecialtyChange}
          >
            {specialties.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
          <label>Search Doctors</label>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by name or specialty..."
          />
        </div>
      </div>
    </div>
  );
};

export default FindDoctorSearch;
