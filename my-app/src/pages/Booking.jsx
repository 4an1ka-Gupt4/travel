function Booking() { // React function component (like function in your PDF)

  function bookTicket() { // function to handle booking button click

    // get value from input field using id (DOM concept from your PDF)
    let name = document.getElementById("name").value;

    // get destination value
    let place = document.getElementById("place").value;

    // get number of persons
    let persons = document.getElementById("persons").value;

    // check if any field is empty
    if (name === "" || place === "" || persons === "") {

      // show alert if fields are empty (PDF concept)
      alert("Please fill all details");

    } else {

      // show booking confirmation using alert
      alert(
        "Booking Confirmed\n" +   // newline \n for formatting
        "Name: " + name + "\n" +
        "Destination: " + place + "\n" +
        "Persons: " + persons
      );
    }
  }

  return ( // JSX starts here (UI part)

    <div className="booking-container"> {/* outer container */}

      <div className="booking-card"> {/* card box for form */}

        <h1>Travel Booking</h1> {/* heading */}

        {/* input field for name */}
        <input id="name" type="text" placeholder="Enter Name" />

        {/* input field for destination */}
        <input id="place" type="text" placeholder="Enter Destination" />

        {/* input field for number of persons */}
        <input id="persons" type="number" placeholder="Number of Persons" />

        {/* button with onClick event calling function */}
        <button onClick={bookTicket}>Book Now</button>

      </div>

    </div>
  );
}

export default Booking; // export component so it can be used in App.jsx
