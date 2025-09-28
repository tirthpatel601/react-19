import React, { useOptimistic } from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { Prev } from 'react-bootstrap/esm/PageItem';


function App() {

  const [skill,setSkills]=useState([])
  const [name,setName]=useState("");
  const [optSkills,setOptSkills]=useOptimistic(skill)
  

  useEffect(()=>{
    userSkills();
  },[])

const userSkills =async()=>{
let response =await fetch("http://localhost:3000/slills")
response =await response.json()
setSkills(response)
}

function sleep (ms){
  return new Promise(res=>setTimeout(res,ms))
}
const addSkills =async()=>{
  const id =Math.random()*10 
  setOptSkills((prev)=>[...prev,{name,id}]) 
  let response= await fetch("http://localhost:3000/slills",{
    method :"post",
    body :JSON.stringify({name ,id })
  });
     await sleep(3000)
  response =await response.json()

  console.log("apple",response);
  
  if(response){
  userSkills();
}
}

  return (
    <div>
      <form action={addSkills}>
      <h1>Use Optimistic  Hook </h1>

      <input type="text" onChange={(e)=>setName(e.target.value)} placeholder='Enter The Skills ' name="" id="" /><br /><br />  
      <button >Add</button>
      </form>
       {
        optSkills.map((item, index) => (
          <div key={index}>{item.name}</div>
        ))
      }


    </div>
  )
}

export default App;
