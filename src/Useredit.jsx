import React from 'react'
import { useEffect } from 'react';
import { useParams } from 'react-router'
import { useState } from 'react';
import { useNavigate } from 'react-router';

function Useredit() {
    const {id}=useParams(); 

      const [name,setName] = useState('')
      const [age,setAge] = useState('')
      const [email,setEmail] = useState('')
        const url ="http://localhost:3000/users/"+id;
        const navigate =useNavigate();



    useEffect(()=>{
     tirth()
    },[])

    const tirth =async()=>{
      
        
          let response =await fetch(url);
          response= await response.json();
            //   console.log(response);
              setName(response.name);
              setAge(response.age);
              setEmail(response.email);


    }
    

    const Update=async()=>{
      console.log(name,age,email);
      let response =await fetch(url,{
        method :"put",
        body :JSON.stringify({name,age,email})
      });
       response =await response.json();
      console.log(response);

      if(response){
        alert("User Upadated");

      }
      navigate('/');
    }
  return (
    <div className='mn'>
      <h1>Edit User Deatils</h1>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder='Enter User Name' /><br /><br />
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder='Enter User Age' /><br /><br />
        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter User Email' /><br /><br />
        <button onClick={Update}>Update User</button>
    </div>
  )
}

export default Useredit
