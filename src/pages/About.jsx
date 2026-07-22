import "./About.css";

function About() {
  return (
    <div className="about-container">

      <div className="about-header">
        <h1>About Smart Parking Management System</h1>
        <p>
          A modern web application designed to simplify parking slot
          reservation, management, and monitoring for both users and
          administrators.
        </p>
      </div>

      <div className="about-section">
        <h2>Project Overview</h2>
        <p>
          Smart Parking Management System allows users to search available
          parking slots, book parking spaces, make payments, and manage their
          bookings online. Administrators can monitor parking slots, bookings,
          users, and reports through a centralized dashboard.
        </p>
      </div>

      <div className="about-section">
        <h2>Key Features</h2>

        <ul>
          <li>🚗 User Registration & Login</li>
          <li>🅿️ View Available Parking Slots</li>
          <li>📅 Online Parking Slot Booking</li>
          <li>💳 Secure Payment Module</li>
          <li>📋 Booking History</li>
          <li>👤 User Profile Management</li>
          <li>📊 Admin Dashboard</li>
          <li>👥 User & Booking Management</li>
          <li>📈 Reports and Analytics</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Technology Stack</h2>

        <div className="tech-grid">

          <div className="tech-card">
            <h3>Frontend</h3>
            <p>React.js, HTML, CSS, JavaScript</p>
          </div>

          <div className="tech-card">
            <h3>Backend</h3>
            <p>Spring Boot (Java)</p>
          </div>

          <div className="tech-card">
            <h3>Database</h3>
            <p>MySQL</p>
          </div>

          <div className="tech-card">
            <h3>Tools</h3>
            <p>VS Code, IntelliJ IDEA, Git & GitHub</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default About;