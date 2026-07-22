import { useState } from "react";
import "./ManageUsers.css";

function ManageUsers() {

  const [users, setUsers] = useState([
    {
      id:1,
      name:"Rahul Kumar",
      email:"rahul@gmail.com",
      phone:"9876543210",
      role:"User",
      status:"Active"
    },
    {
      id:2,
      name:"Priya Sharma",
      email:"priya@gmail.com",
      phone:"9123456780",
      role:"User",
      status:"Active"
    },
    {
      id:3,
      name:"Admin",
      email:"admin@smartparking.com",
      phone:"9000000000",
      role:"Admin",
      status:"Active"
    }
  ]);


  const [newUser,setNewUser]=useState({
    name:"",
    email:"",
    phone:"",
    role:"User",
    status:"Active"
  });


  const [editingId,setEditingId]=useState(null);

  const [search,setSearch]=useState("");



  const handleChange=(e)=>{

    setNewUser({
      ...newUser,
      [e.target.name]:e.target.value
    });

  };



  const addUser=()=>{

    if(
      !newUser.name ||
      !newUser.email ||
      !newUser.phone
    ){

      alert("Please fill all details");
      return;

    }


    setUsers([
      ...users,
      {
        id:Date.now(),
        ...newUser
      }
    ]);


    setNewUser({
      name:"",
      email:"",
      phone:"",
      role:"User",
      status:"Active"
    });


    alert("User Added Successfully");

  };



  const deleteUser=(id)=>{

    if(window.confirm("Delete this user?")){

      setUsers(
        users.filter(
          user=>user.id!==id
        )
      );

    }

  };



  const editUser=(id)=>{

    setEditingId(id);

  };



  const saveUser=()=>{

    setEditingId(null);

    alert("User Updated Successfully");

  };



  const updateUser=(id,field,value)=>{

    setUsers(
      users.map(
        user=>
          user.id===id
          ?
          {
            ...user,
            [field]:value
          }
          :
          user
      )
    );

  };



  const filteredUsers=users.filter(
    user=>
      user.name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      )
  );



return (

<div className="manage-users-container">


<h1>Manage Users</h1>



<div className="search-box">

<input

type="text"

placeholder="Search User..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

</div>





<div className="add-user">


<input

type="text"

name="name"

placeholder="User Name"

value={newUser.name}

onChange={handleChange}

/>



<input

type="email"

name="email"

placeholder="Email"

value={newUser.email}

onChange={handleChange}

/>



<input

type="text"

name="phone"

placeholder="Phone Number"

value={newUser.phone}

onChange={handleChange}

/>



<select

name="role"

value={newUser.role}

onChange={handleChange}

>

<option>User</option>

<option>Admin</option>

</select>



<button

className="add-user-btn"

onClick={addUser}

>

Add User

</button>



</div>





<table>


<thead>

<tr>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

<th>Role</th>

<th>Status</th>

<th>Actions</th>


</tr>

</thead>




<tbody>


{
filteredUsers.map(user=>(


<tr key={user.id}>


<td>

{
editingId===user.id?

<input

value={user.name}

onChange={
(e)=>
updateUser(
user.id,
"name",
e.target.value
)
}

/>

:

user.name

}

</td>



<td>

{
editingId===user.id?

<input

value={user.email}

onChange={
(e)=>
updateUser(
user.id,
"email",
e.target.value
)
}

/>

:

user.email

}

</td>




<td>

{
editingId===user.id?

<input

value={user.phone}

onChange={
(e)=>
updateUser(
user.id,
"phone",
e.target.value
)
}

/>

:

user.phone

}

</td>





<td>

{
editingId===user.id?

<select

value={user.role}

onChange={
(e)=>
updateUser(
user.id,
"role",
e.target.value
)
}

>

<option>User</option>

<option>Admin</option>


</select>

:

user.role

}

</td>






<td>


{
editingId===user.id?

<select

value={user.status}

onChange={
(e)=>
updateUser(
user.id,
"status",
e.target.value
)
}

>

<option>Active</option>

<option>Inactive</option>

</select>

:

<span className={
user.status==="Active"
?
"active-status"
:
"inactive-status"
}>

{user.status}

</span>

}



</td>





<td>


{

editingId===user.id?


<button

className="save-btn"

onClick={saveUser}

>

Save

</button>


:

<button

className="edit-btn"

onClick={()=>editUser(user.id)}

>

Edit

</button>


}




<button

className="delete-btn"

onClick={()=>deleteUser(user.id)}

>

Delete

</button>



</td>


</tr>


))

}



</tbody>


</table>



</div>


);


}


export default ManageUsers;