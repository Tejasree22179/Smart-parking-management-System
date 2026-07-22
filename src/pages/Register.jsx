import { useState } from "react";
import "./Reports.css";

function Reports() {

  const [filter,setFilter] = useState("Monthly");


  const reports = [
    {
      title:"Total Bookings",
      value:"2,540",
      icon:"📋"
    },
    {
      title:"Total Revenue",
      value:"₹8,45,600",
      icon:"💰"
    },
    {
      title:"Active Users",
      value:"1,248",
      icon:"👥"
    },
    {
      title:"Occupied Slots",
      value:"172",
      icon:"🚗"
    }
  ];



  const downloadReport=()=>{

    alert("Report generated successfully!");

  };



return(

<div className="reports-container">


<h1>Parking Reports</h1>



<div className="report-filter">


<select

value={filter}

onChange={(e)=>setFilter(e.target.value)}

>

<option>Daily</option>

<option>Weekly</option>

<option>Monthly</option>

<option>Yearly</option>

</select>


<button onClick={downloadReport}>

Generate Report

</button>


</div>





<div className="report-cards">


{
reports.map(
(item,index)=>(

<div className="report-card" key={index}>


<div className="report-icon">

{item.icon}

</div>


<h2>{item.value}</h2>


<p>{item.title}</p>


</div>


)

)

}


</div>





<div className="report-table">


<h2>Booking Summary</h2>


<table>


<thead>

<tr>

<th>Date</th>

<th>Total Booking</th>

<th>Completed</th>

<th>Cancelled</th>

<th>Revenue</th>

</tr>

</thead>


<tbody>


<tr>

<td>22-07-2026</td>

<td>120</td>

<td>110</td>

<td>10</td>

<td>₹25,000</td>

</tr>



<tr>

<td>23-07-2026</td>

<td>145</td>

<td>138</td>

<td>7</td>

<td>₹32,500</td>

</tr>



<tr>

<td>24-07-2026</td>

<td>160</td>

<td>152</td>

<td>8</td>

<td>₹38,700</td>

</tr>



</tbody>


</table>


</div>





<div className="analytics-box">


<h2>Parking Analytics</h2>


<div className="progress-item">

<p>Car Parking Usage</p>

<div className="progress">

<span style={{width:"80%"}}></span>

</div>

</div>



<div className="progress-item">

<p>Bike Parking Usage</p>

<div className="progress">

<span style={{width:"60%"}}></span>

</div>

</div>




<div className="progress-item">

<p>EV Charging Usage</p>

<div className="progress">

<span style={{width:"45%"}}></span>

</div>

</div>



</div>


</div>


);


}


export default Reports;