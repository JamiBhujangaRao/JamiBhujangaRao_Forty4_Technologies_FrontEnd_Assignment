import React, { useEffect } from 'react';
import { useUsers } from '../context/UserContext';
import UserCard from './UserCard';
import CreateUser from './CreateUser';

function Dashboard() {
  const { 
    loading, 
    error, 
    searchTerm, 
    setSearchTerm, 
    getFilteredUsers, 
    fetchUsers,
    users
  } = useUsers();

  const filteredUsers = getFilteredUsers();

  useEffect(() => {
    fetchUsers();
  }, []); // Only run once on mount

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          Loading users...
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>User Dashboard</h1>
        <p>Manage and view user information</p>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <CreateUser />
      </div>

      <div className="users-grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center', 
            padding: '40px',
            color: '#718096'
          }}>
            {searchTerm ? 'No users found matching your search.' : 'No users available.'}
          </div>
        )}
      </div>

      {filteredUsers.length > 0 && (
        <div style={{ 
          textAlign: 'center', 
          color: '#718096',
          marginTop: '20px'
        }}>
          Showing {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
