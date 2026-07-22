import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">🚗 SmartPark</Link>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/parking-slots">Parking Slots</Link>
        </li>

        <li>
          <Link to="/booking">Booking</Link>
        </li>

        <li>
          <Link to="/my-bookings">My Bookings</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/dashboard">Admin</Link>
        </li>

        <li>
          <Link to="/profile">Profile</Link>
        </li>

        <li>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;