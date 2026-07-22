import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {

  const navigate = useNavigate();


  const [paymentMethod,setPaymentMethod] = useState("UPI");


  const booking =
    JSON.parse(
      localStorage.getItem("booking")
    ) || {};



  const handlePayment=(e)=>{

    e.preventDefault();


    alert("Payment Successful");


    navigate("/booking-success");

  };



return (

<div className="payment-container">


<h1>Payment</h1>



<div className="payment-box">



<div className="booking-summary">


<h2>Booking Summary</h2>


<p>
<strong>Name:</strong> {booking.name || "User"}
</p>


<p>
<strong>Vehicle:</strong> {booking.vehicleType || "Car"}
</p>


<p>
<strong>Vehicle Number:</strong> {booking.vehicleNumber || "----"}
</p>


<p>
<strong>Parking Slot:</strong> {booking.slot || "A1"}
</p>


<p>
<strong>Date:</strong> {booking.date || "----"}
</p>


<p>
<strong>Duration:</strong> {booking.duration || "1"} Hours
</p>



<h3>
Total Amount: ₹200
</h3>


</div>





<form 
className="payment-form"
onSubmit={handlePayment}
>



<h2>Select Payment Method</h2>



<label>

<input

type="radio"

value="UPI"

checked={paymentMethod==="UPI"}

onChange={(e)=>setPaymentMethod(e.target.value)}

/>

UPI Payment

</label>




<label>

<input

type="radio"

value="Card"

checked={paymentMethod==="Card"}

onChange={(e)=>setPaymentMethod(e.target.value)}

/>

Debit / Credit Card

</label>





<label>

<input

type="radio"

value="Cash"

checked={paymentMethod==="Cash"}

onChange={(e)=>setPaymentMethod(e.target.value)}

/>

Cash Payment

</label>





{
paymentMethod==="UPI" &&

<input

type="text"

placeholder="Enter UPI ID"

/>

}




{
paymentMethod==="Card" &&

<>

<input

type="text"

placeholder="Card Number"

/>


<input

type="text"

placeholder="Card Holder Name"

/>

</>

}





<button

type="submit"

className="pay-btn"

>

Pay Now

</button>



</form>



</div>


</div>


);

}


export default Payment;