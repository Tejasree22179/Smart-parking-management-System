import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import {
  FaParking,
  FaCar,
  FaUsers,
  FaMoneyBillWave,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaUserShield,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* Header */}

      <div className="dashboard-header">

        <div>
          <h1>Admin Dashboard</h1>
          <p>Smart Parking Management System</p>
        </div>

        <button
          className="admin-btn"
          onClick={() => navigate("/profile")}
        >
          <FaUserShield />
          Admin Profile
        </button>

      </div>

      {/* Statistics */}

      <div className="stats">

        <div className="card">
          <FaParking className="card-icon green" />
          <h2>250</h2>
          <p>Total Parking Slots</p>
        </div>

        <div className="card">
          <FaCar className="card-icon orange" />
          <h2>172</h2>
          <p>Occupied Slots</p>
        </div>

        <div className="card">
          <FaUsers className="card-icon blue" />
          <h2>1,248</h2>
          <p>Registered Users</p>
        </div>

        <div className="card">
          <FaMoneyBillWave className="card-icon red" />
          <h2>₹4,82,600</h2>
          <p>Monthly Revenue</p>
        </div>

      </div>

      {/* Dashboard Grid */}

      <div className="dashboard-grid">

        <div className="panel">

          <h2>Parking Status</h2>

          <table>

            <tbody>

              <tr>
                <td>🟢 Available Slots</td>
                <td>78</td>
              </tr>

              <tr>
                <td>🟠 Reserved Slots</td>
                <td>40</td>
              </tr>

              <tr>
                <td>🔴 Occupied Slots</td>
                <td>132</td>
              </tr>

              <tr>
                <td>⚡ EV Charging Slots</td>
                <td>18</td>
              </tr>

            </tbody>

          </table>

        </div>

        <div className="panel">

          <h2>Today's Summary</h2>

          <table>

            <tbody>

              <tr>
                <td>Total Bookings</td>
                <td>94</td>
              </tr>

              <tr>
                <td>Revenue</td>
                <td>₹18,450</td>
              </tr>

              <tr>
                <td>New Users</td>
                <td>32</td>
              </tr>

              <tr>
                <td>Cancelled Bookings</td>
                <td>5</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

      {/* Quick Actions */}

      <div className="panel">

        <h2>Quick Actions</h2>

        <div className="actions">

          <button onClick={() => navigate("/manage-slots")}>
            <FaParking />
            Manage Slots
          </button>

          <button onClick={() => navigate("/manage-bookings")}>
            <FaClipboardList />
            Manage Bookings
          </button>

          <button onClick={() => navigate("/manage-users")}>
            <FaUsers />
            Manage Users
          </button>

          <button onClick={() => navigate("/reports")}>
            <FaChartBar />
            Reports
          </button>

          <button onClick={() => navigate("/settings")}>
            <FaCog />
            Settings
          </button>

        </div>

      </div>

      {/* Recent Bookings */}

      <div className="panel">

        <h2>Recent Bookings</h2>

        <table className="booking-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Slot</th>
              <th>Vehicle</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>BK1001</td>
              <td>Rahul</td>
              <td>A12</td>
              <td>Car</td>
              <td><span className="completed">Completed</span></td>
            </tr>

            <tr>
              <td>BK1002</td>
              <td>Priya</td>
              <td>B05</td>
              <td>Bike</td>
              <td><span className="active">Active</span></td>
            </tr>

            <tr>
              <td>BK1003</td>
              <td>Kiran</td>
              <td>C18</td>
              <td>EV</td>
              <td><span className="completed">Completed</span></td>
            </tr>

            <tr>
              <td>BK1004</td>
              <td>Sneha</td>
              <td>D09</td>
              <td>SUV</td>
              <td><span className="cancelled">Cancelled</span></td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;