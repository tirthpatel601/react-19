import React from 'react'
import { Link, useParams } from 'react-router'

function UserDeatails() {

  const value=useParams()
  // console.log(value.id);
  
  return (
    <div>
      <h2>User Details  Page</h2>
      <h4>User Id Is : {value.name}</h4>
      <h3><Link to="/user" >Back</Link></h3>
    </div>
  )
}

export default UserDeatails
