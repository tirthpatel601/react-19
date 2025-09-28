import { useState } from "react";

function Wrapper (){
    const[val1,stetval1]=useState("")
    const[val2,stetval2]=useState("")
    const[val3,stetval3]=useState("")
    const[skill,setSkill]=useState([])
  const hs = (e) => {
  if (e.target.checked) {
    setSkill([...skill, e.target.value]);
  } else {
    setSkill(skill.filter((item) => item !== e.target.value));
  }



  }
  
    return(
         <div>
            <div>
                <h3>Main Information</h3>
                <input type="text" value={val1}  onChange={(e)=>stetval1(e.target.value)} placeholder="Enter Your Name " /><br />
                <label htmlFor="">Please Enter Your Name </label><br />
                <br />
                <input type="Password" value={val2}  onChange={(e)=>stetval2(e.target.value)} placeholder="Enter Your Password "  /><br />
                <label htmlFor="">Please Enter Your Password </label><br />
                  <br /> 
                <input type="Email" value={val3}  onChange={(e)=>stetval3(e.target.value)} placeholder="Enter Your Email " /><br />
                <label htmlFor="">Please Enter Your Email </label><br />


                <button onClick={()=>{
                    stetval1("");
                    stetval2("");
                    stetval3("");
                }}> Clear</button>
                
            
            </div>
      <h2>Select Your Skil</h2>
      <input  type="checkbox" onChange={hs} name="" id="php" value="php" />
      <label htmlFor="php">PHP</label>
      <br />
      <br />

      <input type="checkbox" onChange={hs} name="" id="java" value="java" />
      <label htmlFor="java">JAVA </label>
      <br />
      <br />

      <input  type="checkbox"  onChange={hs} name="" id="html" value="html" />
      <label htmlFor="html">HTML</label>
      <br />
      <br />

      <input type="checkbox"  onChange={hs} name="" id="css" value="css" />
      <label htmlFor="css">CSS</label>
      <br />
      <br />

      <input type="checkbox"  onChange={hs} name="" id="reactjs" value="reactjs" />
      <label htmlFor="reactjs">REACTJS</label>


      <button onClick={() => {
  console.log({
    name: val1,
    password: val2,
    email: val3,
    skills: skill
  });
}}>
  Submit
</button>

 
      {/* <h1>{skill}</h1>  */}
      </div>
    )
}

export default Wrapper;