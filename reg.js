
let form = document.getElementById("registrationform");

let registrations = [];

form.addEventListener("submit", function (event) {

    event.preventDefault();

    console.log("Form Submitted");

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let college = document.getElementById("college").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let year = document.getElementById("year").value;
    let eventName = document.getElementById("event").value;
    let participation = document.getElementById("participation").value;

    if (!/^[a-zA-Z ]+$/.test(name)) {
        alert("Please enter a valid name");
        return;
    }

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

    if (year === "" || eventName === "" || participation === "") {
        alert("Please select all required options.");
        return;
    }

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

    form.reset();

});

