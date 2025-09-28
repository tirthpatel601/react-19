import React from 'react'
import { Link } from 'react-router'

function User() {
    const userdata =[
        {id :1 , name :"Anil"},
        {id :2 , name :"Raj"},
        {id :3 , name :"Man"},
        {id :4 , name :"Ram"},
        {id :5 , name :"Meet"},
        {id :6 , name :"Kalu"},
        
    ]
  return (
    <div className='wo'>
      <h1>User Data</h1>
      {
        userdata.map((item,index)=>(
           <div key={index} >
            <h3><Link to={"/user/"+item.name}>{item .name}</Link></h3>
           </div> 
        ))
      }
      <h1>User Data With URL</h1>
      {
        userdata.map((item,index)=>(
           <div key={index} >
            <h3><Link to={"/user/"+item.name +"/"+item.id}>{item .name}</Link></h3>
           </div> 
        ))
      }
    </div>
  )
}

export default User
