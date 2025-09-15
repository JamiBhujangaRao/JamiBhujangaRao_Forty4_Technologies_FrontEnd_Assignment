import React from 'react';
import './index.css';

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About This Application</h1>
        <div className="about-section">
          <h2>Project Overview</h2>
          <p>
            This is a modern user management application built with React, featuring a clean and intuitive interface 
            for managing user data. The application demonstrates modern React patterns including Context API, 
            custom hooks, and component composition.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Features</h2>
          <ul>
            <li>User Dashboard with grid layout</li>
            <li>Real-time search and filtering</li>
            <li>Add new users with form validation</li>
            <li>Detailed user profile views</li>
            <li>Responsive design for all devices</li>
            <li>Dark/Light theme support</li>
          </ul>
        </div>
        
        <div className="about-section">
          <h2>Technology Stack</h2>
          <div className="tech-stack">
            <span className="tech-item">React 18</span>
            <span className="tech-item">React Router</span>
            <span className="tech-item">Context API</span>
            <span className="tech-item">Axios</span>
            <span className="tech-item">CSS3</span>
            <span className="tech-item">JSONPlaceholder API</span>
          </div>
        </div>
        
        <div className="about-section">
          <h2>Developer</h2>
          <p>
            This application was developed as part of a frontend assignment, showcasing modern React development 
            practices and clean code architecture.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
