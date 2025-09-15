import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = useUsers();

  const user = users.find(u => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="container">
        <div className="error">
          User not found!
        </div>
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Dashboard
      </button>
      
      <div className="user-details">
        <h2>{user.name}</h2>
        
        <div className="detail-section">
          <h3>📞 Contact Information</h3>
          <div className="detail-item">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{user.phone}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Website:</span>
            <span className="detail-value">
              <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                {user.website}
              </a>
            </span>
          </div>
        </div>

        <div className="detail-section">
          <h3>🏢 Company Information</h3>
          <div className="detail-item">
            <span className="detail-label">Company:</span>
            <span className="detail-value">{user.companyName}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Catchphrase:</span>
            <span className="detail-value">"{user.company?.catchPhrase || 'N/A'}"</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Business:</span>
            <span className="detail-value">{user.company?.bs || 'N/A'}</span>
          </div>
        </div>

        <div className="detail-section">
          <h3>🏠 Address Information</h3>
          <div className="detail-item">
            <span className="detail-label">Street:</span>
            <span className="detail-value">{user.address?.street || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Suite:</span>
            <span className="detail-value">{user.address?.suite || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">City:</span>
            <span className="detail-value">{user.address?.city || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Zip Code:</span>
            <span className="detail-value">{user.address?.zipcode || 'N/A'}</span>
          </div>
        </div>

        <div className="detail-section">
          <h3>🌍 Geo Location</h3>
          <div className="detail-item">
            <span className="detail-label">Latitude:</span>
            <span className="detail-value">{user.address?.geo?.lat || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Longitude:</span>
            <span className="detail-value">{user.address?.geo?.lng || 'N/A'}</span>
          </div>
          {user.address?.geo?.lat && user.address?.geo?.lng && (
            <div className="detail-item">
              <span className="detail-label">Map:</span>
              <span className="detail-value">
                <a 
                  href={`https://www.google.com/maps?q=${user.address.geo.lat},${user.address.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Google Maps
                </a>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
