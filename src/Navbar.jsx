import { Link, NavLink } from "react-router";
import './header.css'
import { Outlet } from "react-router";
export default function Navbar() {
  return (
    <div>
      <div className="header">
      <div>
      <NavLink className="link" to= "/"><h2>Logo</h2></NavLink>
      </div>
      <div>
         <ul>
            <li>
                <NavLink className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}  to="/">Home</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/search">Search</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/in/user/about">About</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/in/user/Contect">Contect</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/collage">Collage</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/User">User</NavLink>
            </li>
             <li>
                <NavLink  className="link" to="/User/list">List</NavLink>
            </li>
            
            
         </ul>
      </div>
 
    </div>
 <Outlet />
    </div>
  );
}
