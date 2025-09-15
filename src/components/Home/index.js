import React from 'react';
import './index.css';

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to User Management System</h1>
        <p>This is a comprehensive user management application built with React.</p>
        <div className="features">
          <div className="feature">
            <h3>User Dashboard</h3>
            <p>View and manage all users in one place</p>
          </div>
          <div className="feature">
            <h3>Search & Filter</h3>
            <p>Find users quickly with our search functionality</p>
          </div>
          <div className="feature">
            <h3>Add New Users</h3>
            <p>Create new user profiles with detailed information</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
