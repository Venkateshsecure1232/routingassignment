
import { NavLink, Outlet } from 'react-router-dom';

export default function Services(){
 return(
  <div className="card">
   <h2>Services</h2>
   <p>Select a service below:</p>
   <div className="subnav">
    <NavLink to="web-development">Web Development</NavLink>
    <NavLink to="app-development">App Development</NavLink>
    <NavLink to="ui-ux-design">UI/UX Design</NavLink>
   </div>
   <Outlet />
  </div>
 )
}
