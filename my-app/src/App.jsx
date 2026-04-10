// importing CSS file for styling
import './App.css'

// importing Navbar component
import Navbar from './components/Navbar.jsx'

// importing routing components from react-router-dom
import { Routes, Route } from 'react-router-dom'

// importing all page components
import Home from './pages/Home.jsx'
import Destinations from './pages/Destinations.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'

// importing Footer component
import Footer from './components/Footer.jsx'

// importing About page
import About from './pages/About.jsx'

// importing Booking page
import Booking from "./pages/Booking";


// main App component
function App() {

  // returning JSX (UI structure)
  return (

    // main container div
    <div>

      {/* Navbar displayed on top of every page */}
      <Navbar />

      {/* Routes → used to switch pages without reload */}
      <Routes>

        {/* Home page route */}
        <Route path="/" element={<Home />} />

        {/* Destinations page route */}
        <Route path="/destinations" element={<Destinations />} />

        {/* Gallery page route */}
        <Route path="/gallery" element={<Gallery />} />

        {/* Contact page route */}
        <Route path="/contact" element={<Contact />} />

        {/* About page route */}
        <Route path="/about" element={<About />} />

        {/* Booking page route */}
        <Route path="/booking" element={<Booking />} />

      </Routes>

      {/* Footer displayed at bottom of every page */}
      <Footer />

    </div>
  )
}

// exporting App component
export default App