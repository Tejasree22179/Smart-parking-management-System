import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ParkingSlots.css";


function ParkingSlots(){

const navigate = useNavigate();


const [search,setSearch]=useState("");



const [slots,setSlots]=useState([

{
id:1,
name:"A1",
type:"Car",
status:"Available"
},

{
id:2,
name:"A2",
type:"Car",
status:"Occupied"
},

{
id:3,
name:"B1",
type:"Bike",
status:"Available"
},

{
id:4,
name:"B2",
type:"Bike",
status:"Available"
},

{
id:5,
name:"C1",
type:"EV",
status:"Occupied"
},

{
id:6,
name:"C2",
type:"EV",
status:"Available"
}

]);





const bookSlot=(slot)=>{


if(slot.status==="Occupied"){

alert("This slot is already occupied");

return;

}


localStorage.setItem(
"selectedSlot",
JSON.stringify(slot)
);


navigate("/booking");


};





const filteredSlots = slots.filter(

slot=>

slot.name
.toLowerCase()
.includes(
search.toLowerCase()
)

);





return(


<div className="parking-container">


<h1>
Available Parking Slots
</h1>




<div className="search-area">


<input

type="text"

placeholder="Search Slot..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>





<div className="slots-grid">


{

filteredSlots.map(slot=>(


<div

className={
slot.status==="Available"
?
"slot-card available"
:
"slot-card occupied"
}

key={slot.id}

>


<h2>

{slot.name}

</h2>



<p>
Vehicle Type:
{slot.type}
</p>



<span>

{slot.status}

</span>





<button

disabled={
slot.status==="Occupied"
}

onClick={()=>bookSlot(slot)}

>

{

slot.status==="Available"

?

"Book Slot"

:

"Occupied"

}


</button>



</div>


))


}



</div>




</div>


);


}


export default ParkingSlots;