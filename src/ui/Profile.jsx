import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../slices/profileSlice';
import './Profile.css';

const Profile = () => {
  const user = useSelector((state) => state.profile.user);
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState(user);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    dispatch(updateProfile(formData));
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <img src={user.profileImage} alt={user.name} className="profile-image" />
          <div className="profile-header-info">
            <h1>{user.name}</h1>
            <p>Member since 2024</p>
          </div>
        </div>

        <div className="profile-content">
          {!isEditing ? (
            <>
              <section className="profile-section">
                <h2>Personal Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Name</label>
                    <p>{user.name}</p>
                  </div>
                  <div className="info-item">
                    <label>Email</label>
                    <p>{user.email}</p>
                  </div>
                  <div className="info-item">
                    <label>Phone</label>
                    <p>{user.phone}</p>
                  </div>
                  <div className="info-item full-width">
                    <label>Address</label>
                    <p>{user.address}</p>
                  </div>
                </div>
              </section>

              <section className="profile-section">
                <h2>Account Settings</h2>
                <div className="settings-list">
                  <div className="setting-item">
                    <span>📧 Email Notifications</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-item">
                    <span>📱 SMS Notifications</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="setting-item">
                    <span>🔔 Order Updates</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
              </section>

              <button onClick={() => setIsEditing(true)} className="edit-btn">
                ✏️ Edit Profile
              </button>
            </>
          ) : (
            <>
              <section className="profile-section edit-section">
                <h2>Edit Profile</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>
                </div>

                <div className="edit-actions">
                  <button onClick={handleSave} className="save-btn">
                    💾 Save Changes
                  </button>
                  <button onClick={() => setIsEditing(false)} className="cancel-btn">
                    ❌ Cancel
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
