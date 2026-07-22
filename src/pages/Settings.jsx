import { useState } from "react";
import "./Settings.css";

function Settings() {

  const [settings,setSettings] = useState({

    systemName:"Smart Parking Management System",
    email:"admin@smartparking.com",
    phone:"9000000000",
    parkingLimit:"250",
    bookingDuration:"24",
    notifications:true,
    maintenance:false

  });



  const [saved,setSaved] = useState(false);



  const handleChange=(e)=>{

    const {name,value,type,checked}=e.target;

    setSettings({

      ...settings,

      [name]:
      type==="checkbox"
      ?
      checked
      :
      value

    });

  };



  const saveSettings=()=>{

    setSaved(true);

    setTimeout(()=>{

      setSaved(false);

    },3000);


  };



  const resetSettings=()=>{

    setSettings({

      systemName:"Smart Parking Management System",
      email:"admin@smartparking.com",
      phone:"9000000000",
      parkingLimit:"250",
      bookingDuration:"24",
      notifications:true,
      maintenance:false

    });

  };



return (

<div className="settings-container">


<h1>System Settings</h1>



{
saved &&

<div className="success-message">

Settings saved successfully

</div>

}




<div className="settings-card">


<h2>General Settings</h2>



<div className="form-grid">



<div className="form-group">

<label>System Name</label>

<input

type="text"

name="systemName"

value={settings.systemName}

onChange={handleChange}

/>

</div>




<div className="form-group">

<label>Admin Email</label>

<input

type="email"

name="email"

value={settings.email}

onChange={handleChange}

/>

</div>




<div className="form-group">

<label>Contact Number</label>

<input

type="text"

name="phone"

value={settings.phone}

onChange={handleChange}

/>

</div>




<div className="form-group">

<label>Total Parking Slots</label>

<input

type="number"

name="parkingLimit"

value={settings.parkingLimit}

onChange={handleChange}

/>

</div>




<div className="form-group">

<label>Booking Duration Limit (Hours)</label>

<input

type="number"

name="bookingDuration"

value={settings.bookingDuration}

onChange={handleChange}

/>

</div>



</div>


</div>





<div className="settings-card">


<h2>System Controls</h2>




<div className="toggle-box">


<label>

<input

type="checkbox"

name="notifications"

checked={settings.notifications}

onChange={handleChange}

/>

Enable Notifications

</label>



<label>

<input

type="checkbox"

name="maintenance"

checked={settings.maintenance}

onChange={handleChange}

/>

Maintenance Mode

</label>



</div>



</div>





<div className="button-section">


<button

className="save-setting"

onClick={saveSettings}

>

Save Changes

</button>




<button

className="reset-setting"

onClick={resetSettings}

>

Reset

</button>



</div>




</div>


);


}


export default Settings;