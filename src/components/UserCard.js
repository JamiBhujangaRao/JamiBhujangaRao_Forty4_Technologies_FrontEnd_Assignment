import React from 'react';
import { useNavigate } from 'react-router-dom';

function UserCard({ user }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/user/${user.id}`);
  };

  return (
    <div className="user-card" onClick={handleClick}>
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📞 {user.phone}</p>
      <p className="company">🏢 {user.companyName}</p>
    </div>
  );
}

export default UserCard;
