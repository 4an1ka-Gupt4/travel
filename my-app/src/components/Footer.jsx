import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>TravelGo</h2>
      <p>Explore the world with us </p>

      <div className="footer-links">
        <Link to="/">Home</Link>||
        <Link to="/destinations">Destinations</Link> ||
        <Link to="/gallery">Gallery</Link>||
        <Link to="/contact">Contact</Link>||
        <Link to="/about">About</Link>
      </div>

      <p>2026 TravelGo. All rights reserved.</p>
    </footer>
  );
}

export default Footer;