import { useState } from "react";
import "./ManageBookings.css";

function ManageBookings() {

  const [bookings, setBookings] = useState([
    {
      id: "BK1001",
      user: "Rahul Kumar",
      slot: "A1",
      vehicle: "Car",
      date: "22-07-2026",
      time: "10:00 AM",
      status: "Confirmed"
    },
    {
      id: "BK1002",
      user: "Priya Sharma",
      slot: "B5",
      vehicle: "Bike",
      date: "22-07-2026",
      time: "12:30 PM",
      status: "Pending"
    },
    {
      id: "BK1003",
      user: "Kiran",
      slot: "C2",
      vehicle: "EV",
      date: "23-07-2026",
      time: "09:00 AM",
      status: "Cancelled"
    }
  ]);


  const [search,setSearch] = useState("");

  const [editingId,setEditingId] = useState(null);



  const updateBooking=(id,field,value)=>{

    setBookings(
      bookings.map(
        booking =>
        booking.id===id
        ?
        {
          ...booking,
          [field]:value
        }
        :
        booking
      )
    );

  };



  const editBooking=(id)=>{

    setEditingId(id);

  };



  const saveBooking=()=>{

    setEditingId(null);

    alert("Booking Updated Successfully");

  };



  const deleteBooking=(id)=>{

    if(window.confirm("Delete this booking?")){

      setBookings(
        bookings.filter(
          booking=>booking.id!==id
        )
      );

    }

  };



  const filteredBookings = bookings.filter(
    booking =>
    booking.user
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )
  );



return (

<div className="manage-booking-container">


<h1>Manage Bookings</h1>



<div className="booking-search">

<input

type="text"

placeholder="Search Booking User..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

</div>




<table>

<thead>

<tr>

<th>Booking ID</th>
<th>User</th>
<th>Slot</th>
<th>Vehicle</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>



<tbody>


{
filteredBookings.map(
booking=>(

<tr key={booking.id}>


<td>{booking.id}</td>



<td>

{
editingId===booking.id ?

<input

value={booking.user}

onChange={
(e)=>
updateBooking(
booking.id,
"user",
e.target.value
)
}

/>

:

booking.user

}

</td>




<td>

{
editingId===booking.id ?

<input

value={booking.slot}

onChange={
(e)=>
updateBooking(
booking.id,
"slot",
e.target.value
)
}

/>

:

booking.slot

}

</td>




<td>

{
editingId===booking.id ?

<select

value={booking.vehicle}

onChange={
(e)=>
updateBooking(
booking.id,
"vehicle",
e.target.value
)
}

>

<option>Car</option>
<option>Bike</option>
<option>EV</option>

</select>

:

booking.vehicle

}

</td>





<td>

{
booking.date
}

</td>




<td>

{
booking.time
}

</td>





<td>


{
editingId===booking.id ?

<select

value={booking.status}

onChange={
(e)=>
updateBooking(
booking.id,
"status",
e.target.value
)
}

>

<option>Confirmed</option>
<option>Pending</option>
<option>Cancelled</option>
<option>Completed</option>

</select>


:

<span className={
booking.status==="Confirmed"
?
"confirmed"
:
booking.status==="Pending"
?
"pending"
:
"cancelled"
}>

{booking.status}

</span>


}



</td>




<td>


{

editingId===booking.id ?


<button

className="save-btn"

onClick={saveBooking}

>

Save

</button>


:

<button

className="edit-btn"

onClick={
()=>editBooking(booking.id)
}

>

Edit

</button>


}




<button

className="delete-btn"

onClick={
()=>deleteBooking(booking.id)
}

>

Delete

</button>



</td>



</tr>


)

)

}



</tbody>


</table>


</div>


);


}


export default ManageBookings;