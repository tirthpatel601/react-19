import { Link } from "react-router";
import { Outlet } from "react-router";
import { NavLink } from "react-router";

export default function Collage() {
  return (
    <div className="collage">
      <h1> Collage Page Wel Come</h1>
    <h2><Link className="lo" to="/" >Go To Home Page </Link></h2>
      <NavLink className="navlink" to="">Student</NavLink>
      <NavLink  className="navlink" to="collagedepa">Collage Department</NavLink>
      <NavLink  className="navlink" to="collagedeta">Collage Details </NavLink>
      <Outlet />
     
    </div>
  );
}
