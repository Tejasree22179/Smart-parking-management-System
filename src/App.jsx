import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import ParkingSlots from "./pages/ParkingSlots";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";
import BookingSuccess from "./pages/BookingSuccess";

import Dashboard from "./pages/Dashboard";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";

import About from "./pages/About";
import Contact from "./pages/Contact";

import ManageSlots from "./pages/ManageSlots";
import ManageBookings from "./pages/ManageBookings";
import ManageUsers from "./pages/ManageUsers";

import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import "./App.css";


function App() {


  return (

    <BrowserRouter>


      <Navbar />


      <Routes>


        {/* User Pages */}

        <Route 
        path="/" 
        element={<Home />} 
        />


        <Route 
        path="/login" 
        element={<Login />} 
        />


        <Route 
        path="/register" 
        element={<Register />} 
        />


        <Route 
        path="/forgot-password" 
        element={<ForgotPassword />} 
        />



        <Route 
        path="/parking-slots" 
        element={<ParkingSlots />} 
        />


        <Route 
        path="/booking" 
        element={<Booking />} 
        />


        <Route 
        path="/payment" 
        element={<Payment />} 
        />


        <Route 
        path="/booking-success" 
        element={<BookingSuccess />} 
        />



        <Route 
        path="/my-bookings" 
        element={<MyBookings />} 
        />


        <Route 
        path="/profile" 
        element={<Profile />} 
        />



        {/* Dashboard */}

        <Route 
        path="/dashboard" 
        element={<Dashboard />} 
        />



        {/* Admin Pages */}

        <Route 
        path="/manage-slots" 
        element={<ManageSlots />} 
        />


        <Route 
        path="/manage-bookings" 
        element={<ManageBookings />} 
        />


        <Route 
        path="/manage-users" 
        element={<ManageUsers />} 
        />



        <Route 
        path="/reports" 
        element={<Reports />} 
        />


        <Route 
        path="/settings" 
        element={<Settings />} 
        />



        {/* Other Pages */}

        <Route 
        path="/about" 
        element={<About />} 
        />


        <Route 
        path="/contact" 
        element={<Contact />} 
        />



      </Routes>



      <Footer />


    </BrowserRouter>

  );

}


export default App;