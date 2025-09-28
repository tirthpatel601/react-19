import { useState } from "react";

function Skill() {
  const [skill, setSkill] = useState([]);
  const hs = (e) => {
    // console.log(e.target.value, e.target.checked);
    if (e.target.checked) {
      setSkill([...skill , e.target.value])
    }else (
      setSkill(...[skill.filter((item)=>item!= e.target.value)])
    )
  }
  return (
    <div>
      <h2>Select Your Skil</h2>
      <input onChange={hs} type="checkbox" name="" id="php" value="php" />
      <label htmlFor="php">PHP</label>
      <br />
      <br />

      <input onChange={hs} type="checkbox" name="" id="java" value="java" />
      <label htmlFor="java">JAVA </label>
      <br />
      <br />

      <input onChange={hs} type="checkbox" name="" id="html" value="html" />
      <label htmlFor="html">HTML</label>
      <br />
      <br />

      <input onChange={hs} type="checkbox" name="" id="css" value="css" />
      <label htmlFor="css">CSS</label>
      <br />
      <br />

      <input
        onChange={hs}
        type="checkbox"
        name=""
        id="reactjs"
        value="reactjs"
      />
      <label htmlFor="reactjs">REACTJS</label>
 
      <h1>{skill}</h1> 
    </div>
  );
}

export default Skill;
