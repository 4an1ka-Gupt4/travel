// importing Link from react-router-dom for navigation
import { Link } from "react-router-dom";

// functional component for Navbar
function Navbar() {

  // returning JSX 
  return (

    // navbar container
    <nav className="navbar">

      {/* website name/logo */}
      <h2>TravelGo</h2>

      {/* unordered list for navigation links */}
      <ul className="nav-links">

        {/* Home link → navigates to "/" */}
        <li><Link to="/">Home</Link></li>

        {/* Destinations link */}
        <li><Link to="/destinations">Destinations</Link></li>

        {/* Gallery link */}
        <li><Link to="/gallery">Gallery</Link></li>

        {/* Contact link */}
        <li><Link to="/contact">Contact</Link></li>

        {/* About link */}
        <li><Link to="/about">About</Link></li>

        {/* Booking link (newly added page) */}
        <li><Link to="/booking">Booking</Link></li> 

      </ul>
    </nav>
  );
}

// exporting Navbar component so it can be used in App.jsx
export default Navbar;