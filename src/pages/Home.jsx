import { useNavigate } from "react-router-dom";
import { FaParking, FaCar, FaClock, FaShieldAlt } from "react-icons/fa";
import "./Home.css";


function Home(){

const navigate = useNavigate();



return(

<div className="home-container">



{/* Hero Section */}

<section className="hero-section">


<div className="hero-content">


<h1>

Smart Parking
<br/>
Management System

</h1>


<p>

Find, book, and manage your parking slots easily.
A smart solution for hassle-free parking experience.

</p>



<div className="hero-buttons">


<button

className="primary-btn"

onClick={()=>navigate("/parking-slots")}

>

Find Parking

</button>




<button

className="secondary-btn"

onClick={()=>navigate("/booking")}

>

Book Now

</button>



</div>


</div>




<div className="hero-image">


<div className="parking-box">


<FaParking/>

<h2>
Smart Parking
</h2>


<p>
Easy • Fast • Secure
</p>


</div>


</div>


</section>





{/* Features */}


<section className="features-section">


<h2>
Why Choose Smart Parking?
</h2>



<div className="feature-grid">



<div className="feature-card">

<FaParking/>

<h3>
Easy Booking
</h3>

<p>
Reserve your parking slot anytime from anywhere.
</p>

</div>





<div className="feature-card">

<FaCar/>

<h3>
Vehicle Management
</h3>

<p>
Manage your vehicles and parking history easily.
</p>

</div>





<div className="feature-card">

<FaClock/>

<h3>
Save Time
</h3>

<p>
Find available slots without waiting.
</p>

</div>





<div className="feature-card">

<FaShieldAlt/>

<h3>
Secure Parking
</h3>

<p>
Safe and reliable parking management.
</p>

</div>




</div>


</section>






{/* Statistics */}


<section className="stats-section">


<div>

<h2>
500+
</h2>

<p>
Parking Slots
</p>

</div>



<div>

<h2>
1200+
</h2>

<p>
Happy Users
</p>

</div>




<div>

<h2>
24/7
</h2>

<p>
Availability
</p>

</div>




<div>

<h2>
99%
</h2>

<p>
Security
</p>

</div>



</section>



</div>


);


}


export default Home;