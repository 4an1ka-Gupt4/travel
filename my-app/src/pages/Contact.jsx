function Contact() {

  function submitForm() {

    // get value from input (like your booking code)
    let email = document.getElementById("email").value;

    // simple if condition (from PDF)
    if (email === "") {
      alert("Please enter email");
    } 
    else if (!email.includes("@")) {
      alert("Invalid Email");
    } 
    else {
      alert("Form Submitted Successfully");
    }
  }

  return (
    <div>
      <h2>Contact Us</h2>

      {/* simple input */}
      <input 
        type="text" 
        id="email" 
        placeholder="Enter Email" 
      />

      <br /><br />

      {/* button click → function call */}
      <button onClick={submitForm}>
        Submit
      </button>
    </div>
  );
}

export default Contact;