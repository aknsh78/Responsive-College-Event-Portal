
let form = document.getElementById("registrationform");

<<<<<<< HEAD
let registrations = [];

=======
>>>>>>> a46ec77f3b1f88df41053b8c4851847d0e5475b1
form.addEventListener("submit", function (event) {

    event.preventDefault();

<<<<<<< HEAD
    console.log("Form Submitted");

=======
>>>>>>> a46ec77f3b1f88df41053b8c4851847d0e5475b1
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let college = document.getElementById("college").value.trim();
<<<<<<< HEAD
    let roll = document.getElementById("roll").value.trim();
    let year = document.getElementById("year").value;
    let eventName = document.getElementById("event").value;
    let participation = document.getElementById("participation").value;

    if (!/^[a-zA-Z ]+$/.test(name)) {
        alert("Please enter a valid name");
        return;
    }
=======
    let roll = document.getElementById("studentid").value.trim();
    let year = document.getElementById("year").value;
    let eventName = document.getElementById("event").value;
>>>>>>> a46ec77f3b1f88df41053b8c4851847d0e5475b1

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    if (college === "") {
        alert("Please enter your college name");
        return;
    }

    if (roll === "") {
        alert("Please enter your roll number.");
        return;
    }

<<<<<<< HEAD
    if (year === "" || eventName === "" || participation === "") {
=======
    if (year === "" || eventName === "") {
>>>>>>> a46ec77f3b1f88df41053b8c4851847d0e5475b1
        alert("Please select all required options.");
        return;
    }

<<<<<<< HEAD
    let registration = {
        name: name,
        email: email,
        phone: phone,
        college: college,
        roll: roll,
        year: year,
        event: eventName,
        participation: participation
    };

    registrations.push(registration);

    console.log("All Registrations:", registrations);

    alert("Registration successful!");
=======
    alert("Registration Successful!");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("College:", college);
    console.log("Student ID:", roll);
    console.log("Year:", year);
    console.log("Event:", eventName);
>>>>>>> a46ec77f3b1f88df41053b8c4851847d0e5475b1

    form.reset();

});
