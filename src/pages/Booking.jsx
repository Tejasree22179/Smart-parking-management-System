import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

function Booking() {

  const navigate = useNavigate();


  const [bookingData,setBookingData] = useState({

    name:"",
    email:"",
    phone:"",
    vehicleNumber:"",
    vehicleType:"Car",
    slot:"A1",
    date:"",
    time:"",
    duration:""

  });



  const handleChange=(e)=>{

    setBookingData({

      ...bookingData,

      [e.target.name]:e.target.value

    });

  };



  const handleBooking=(e)=>{

    e.preventDefault();


    if(
      !bookingData.name ||
      !bookingData.email ||
      !bookingData.phone ||
      !bookingData.vehicleNumber ||
      !bookingData.date
    ){

      alert("Please fill all required details");

      return;

    }



    // temporary frontend booking success

    localStorage.setItem(
      "booking",
      JSON.stringify(bookingData)
    );


    alert("Booking Confirmed Successfully");


    navigate("/payment");


  };




return (

<div className="booking-container">


<h1>Book Your Parking Slot</h1>



<form 
className="booking-form"
onSubmit={handleBooking}
>



<div className="form-group">

<label>Full Name</label>

<input

type="text"

name="name"

placeholder="Enter your full name"

value={bookingData.name}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Email</label>

<input

type="email"

name="email"

placeholder="Enter email"

value={bookingData.email}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Phone Number</label>

<input

type="tel"

name="phone"

placeholder="Enter phone number"

value={bookingData.phone}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Vehicle Number</label>

<input

type="text"

name="vehicleNumber"

placeholder="Enter vehicle number"

value={bookingData.vehicleNumber}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Vehicle Type</label>

<select

name="vehicleType"

value={bookingData.vehicleType}

onChange={handleChange}

>

<option>Car</option>

<option>Bike</option>

<option>EV</option>

</select>

</div>





<div className="form-group">

<label>Select Parking Slot</label>

<select

name="slot"

value={bookingData.slot}

onChange={handleChange}

>

<option>A1</option>

<option>A2</option>

<option>B1</option>

<option>B2</option>

</select>

</div>





<div className="form-group">

<label>Booking Date</label>

<input

type="date"

name="date"

value={bookingData.date}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Start Time</label>

<input

type="time"

name="time"

value={bookingData.time}

onChange={handleChange}

/>

</div>





<div className="form-group">

<label>Duration (Hours)</label>

<input

type="number"

name="duration"

placeholder="Hours"

value={bookingData.duration}

onChange={handleChange}

/>

</div>





<button

type="submit"

className="book-btn"

>

Confirm Booking

</button>



</form>


</div>


);

}


export default Booking;