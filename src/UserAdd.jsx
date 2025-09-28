import React from "react";
import { useState } from "react";

function UserAdd() {
  const [name,setName] = useState([]);
  const [age,setAge] = useState([]);
  const [email,setEmail] = useState([]);


  const createUser=async()=>{
    console.log(name,age,email);
    const url ="http://localhost:3000/users";
    let response =await fetch(url,{
      method: "Post",
      body:JSON.stringify({name,age,email})
    });
    response =await response.json();


if(response){
  alert("new User Add")
}
    
 
  }
  return (
    <div className="container">
      <div className="yoyo">
        <h2>Add New User</h2>
        <input type="text" onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
        <input type="number" onChange={(e) => setAge(e.target.value)} placeholder="Enter Age" />
        <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
        <button onClick={createUser} >Add User</button>
      </div>
    </div>
  );
}

export default UserAdd;
