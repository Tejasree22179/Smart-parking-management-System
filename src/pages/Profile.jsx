import { useState } from "react";
import {
  FaUserCircle,
  FaCar,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaIdCard,
  FaEdit,
  FaLock,
  FaSignOutAlt,
  FaSave,
} from "react-icons/fa";

import "./Profile.css";

function Profile() {
  const [editing, setEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Tejasree Gondrala",
    email: "tejasree@gmail.com",
    phone: "9876543210",
    address: "Madanapalle, Andhra Pradesh",
    vehicle: "AP39AB1234",
    vehicleType: "Car",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = () => {
    alert("Profile Updated Successfully!");
    setEditing(false);
  };

  const logout = () => {
    alert("Logout functionality will be connected to backend.");
  };

  const changePassword = () => {
    alert("Change Password will be connected to backend.");
  };

  return (
    <div className="profile-page">

      {/* Header */}

      <div className="profile-banner">

        <div className="profile-avatar">
          <FaUserCircle />
        </div>

        <div className="profile-info">
          <h1>{user.name}</h1>

          <p>Premium Parking Member</p>

          <span>User ID : SPM10254</span>
        </div>

      </div>

      {/* Statistics */}

      <div className="stats-grid">

        <div className="stat-card">
          <h2>26</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-card">
          <h2>₹2450</h2>
          <p>Total Payments</p>
        </div>

        <div className="stat-card">
          <h2>25</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>1</h2>
          <p>Active Booking</p>
        </div>

      </div>

      {/* Information */}

      <div className="profile-grid">

        {/* Personal Information */}

        <div className="card">

          <h2>
            <FaIdCard />
            Personal Information
          </h2>

          <div className="input-group">

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={user.name}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>
              <FaEnvelope /> Email
            </label>

            <input
              type="email"
              name="email"
              value={user.email}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>
              <FaPhone /> Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={user.phone}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>
              <FaMapMarkerAlt /> Address
            </label>

            <input
              type="text"
              name="address"
              value={user.address}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

        </div>

        {/* Vehicle Information */}

        <div className="card">

          <h2>
            <FaCar />
            Vehicle Information
          </h2>

          <div className="input-group">

            <label>Vehicle Number</label>

            <input
              type="text"
              name="vehicle"
              value={user.vehicle}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>Vehicle Type</label>

            <select
              name="vehicleType"
              value={user.vehicleType}
              disabled={!editing}
              onChange={handleChange}
            >
              <option>Car</option>
              <option>Bike</option>
              <option>EV</option>
            </select>

          </div>

          <div className="input-group">

            <label>Parking Membership</label>

            <input
              value="Premium Annual Pass"
              disabled
            />

          </div>

          <div className="input-group">

            <label>Registered Since</label>

            <input
              value="January 2026"
              disabled
            />

          </div>

        </div>

      </div>

      {/* Buttons */}

      <div className="profile-buttons">

        {!editing ? (
          <button
            className="edit-btn"
            onClick={() => setEditing(true)}
          >
            <FaEdit />
            Edit Profile
          </button>
        ) : (
          <button
            className="save-btn"
            onClick={saveProfile}
          >
            <FaSave />
            Save Changes
          </button>
        )}

        <button
          className="password-btn"
          onClick={changePassword}
        >
          <FaLock />
          Change Password
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;