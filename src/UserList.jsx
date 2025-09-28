import React, { useEffect } from "react";
import { useState } from "react";
import './App.css'
import { useNavigate } from "react-router";

function UseList() {
  const [value, setValue] = useState([]);
    const [loding, setLoding] = useState(false);
    const navigate =useNavigate();
        const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoding(true)
    getUserData();
  }, []);

  const getUserData = async () => {

    let resonse = await fetch(url);
    resonse = await resonse.json();
    // console.log(resonse);
    setValue(resonse);
    setLoding(false)
  };



  const deleteuser=async(id)=>{
   console.log(id);
   let response =await fetch(url+"/"+id,{
    method :"delete",
   });
   response =await response.json();
  
   if(response){
    alert("user Deleted Succesfully")
     getUserData();
   }

   
  }

  const edituser=(id)=>{
   navigate("/edit/"+id);
  }

  return (
    <div>
      <h1 className="po"></h1>
          <ul  className="me">
         <li>Name</li>
          <li>Age</li>
          <li>Eamil</li>
           <li>Action</li>
        </ul>
      {
        !loding ?
      value.map((hello, index) => (
        <ul key={index} className="me">
          <li>{hello.name}</li>
          <li>{hello.age}</li>
          <li>{hello.email}</li>
             <li><button onClick={()=>deleteuser(hello.id)}>Delete</button></li>
               <li><button onClick={()=>edituser(hello.id)}>Edit</button></li>
        </ul>
      ))
      :<h1>Data loding...</h1>
      }
    </div>
  );
}

export default UseList;
