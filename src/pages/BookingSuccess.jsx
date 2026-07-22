import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaCalendarAlt, FaCar, FaParking } from "react-icons/fa";
import "./BookingSuccess.css";

function BookingSuccess() {

  const navigate = useNavigate();


  const booking =
    JSON.parse(
      localStorage.getItem("booking")
    ) || {};


  const bookingId =
    "SP" + Math.floor(Math.random() * 90000 + 10000);



  return (

    <div className="success-container">


      <div className="success-card">


        <FaCheckCircle className="success-icon"/>


        <h1>
          Booking Successful!
        </h1>


        <p className="success-message">
          Your parking slot has been reserved successfully.
        </p>




        <div className="booking-details">


          <h2>
            Booking Details
          </h2>



          <div className="detail-row">

            <span>
              Booking ID
            </span>

            <strong>
              {bookingId}
            </strong>

          </div>




          <div className="detail-row">

            <span>
              <FaCar/>
              Vehicle
            </span>

            <strong>
              {booking.vehicleType || "Car"}
            </strong>

          </div>





          <div className="detail-row">

            <span>
              <FaParking/>
              Parking Slot
            </span>

            <strong>
              {booking.slot || "A1"}
            </strong>

          </div>





          <div className="detail-row">

            <span>
              <FaCalendarAlt/>
              Date
            </span>

            <strong>
              {booking.date || "Not Selected"}
            </strong>

          </div>





          <div className="detail-row">

            <span>
              Duration
            </span>

            <strong>
              {booking.duration || "1"} Hours
            </strong>

          </div>




        </div>




        <div className="success-buttons">


          <button
            className="primary-btn"
            onClick={() => navigate("/my-bookings")}
          >
            View My Bookings
          </button>




          <button
            className="secondary-btn"
            onClick={() => navigate("/")}
          >
            Back To Home
          </button>



        </div>



      </div>


    </div>

  );

}


export default BookingSuccess;