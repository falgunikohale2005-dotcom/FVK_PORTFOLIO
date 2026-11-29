
// Student Registration Form
document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;
    let mobile = document.getElementById("mobile").value;

    if (mobile.length !== 10 || !/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
    }

    document.getElementById("registrationMessage").innerText =
        "Thank you " + name +
        "! Your demo registration passed validation.";

    this.reset();
});


// Contact Form
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value;

    document.getElementById("contactResponse").innerText =
        "Thank you " + name + "! Your demo message passed validation.";

    this.reset();
});
