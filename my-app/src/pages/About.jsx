function About() {
  return (
    <div className="about">
      
      <div className="about-hero">
        <h1>About TravelGo </h1>
        <p>Your journey begins with us</p>
      </div>

      <div className="about-content">
        <p>
          TravelGo is your trusted travel partner. We help you explore the most 
          beautiful destinations around the world with comfort and affordability.
        </p>

        <div className="about-cards">
          <div className="about-box">
            <h3> 100+ Destinations</h3>
            <p>Explore top places around the world</p>
          </div>

          <div className="about-box">
            <h3> Best Prices</h3>
            <p>Affordable travel packages for everyone</p>
          </div>

          <div className="about-box">
            <h3> Trusted Service</h3>
            <p>Loved by thousands of travelers</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;