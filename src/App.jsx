import React, { use } from 'react'
import { Suspense } from 'react';


const fetchData =fetch("https://dummyjson.com/user").then((response)=>response.json());

const hello =fetchData;

function App() {
  return (
    <div>
      <h1>Calling  use API</h1>
<Suspense fallback={<p>Loding....</p>}> <User value={hello} /></Suspense>
    </div>
  )
}

export default App

const User =({value})=>{
  const tirth =use(value);
  // console.log(tirth.users);
  

return(
  <div>
    <h1>New componemt </h1>
    {
      tirth?.users.map((tej,index)=>(
       <div key={index}>
        <h3>{tej.firstName}</h3>
         <h3>{tej.age}</h3>
       </div>
      ))
    }
  </div>
)
}

