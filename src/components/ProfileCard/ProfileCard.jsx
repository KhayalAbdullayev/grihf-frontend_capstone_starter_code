import React, { useState, useEffect } from 'react';

const ProfileCard = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [editData, setEditData] = useState({
    name: '',
    phone: ''
  });

  useEffect(() => {
    // Load profile data from localStorage
    const name = localStorage.getItem('name') || '';
    const email = localStorage.getItem('email') || '';
    const phone = localStorage.getItem('phone') || '';
    
    setProfile({ name, email, phone });
    setEditData({ name, phone });
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: profile.name,
      phone: profile.phone
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: profile.name,
      phone: profile.phone
    });
  };

  const handleSave = () => {
    // Update profile state
    setProfile({
      ...profile,
      name: editData.name,
      phone: editData.phone
    });

    // Save to localStorage
    localStorage.setItem('name', editData.name);
    localStorage.setItem('phone', editData.phone);

    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '50px' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>My Profile</h2>
          {!isEditing && (
            <button className="btn btn-primary" onClick={handleEdit}>
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <div>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={editData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email (cannot be changed)</label>
              <input
                type="email"
                value={profile.email}
                disabled
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button className="btn btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '15px' }}>
              <p><strong>Name:</strong> {profile.name}</p>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <p><strong>Email:</strong> {profile.email}</p>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <p><strong>Phone:</strong> {profile.phone}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
