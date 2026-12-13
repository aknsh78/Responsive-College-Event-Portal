
let form = document.getElementById("registrationform");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let college = document.getElementById("college").value.trim();
    let roll = document.getElementById("studentid").value.trim();
    let year = document.getElementById("year").value;
    let eventName = document.getElementById("event").value;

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

    if (year === "" || eventName === "") {
        alert("Please select all required options.");
        return;
    }

    alert("Registration Successful!");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("College:", college);
    console.log("Student ID:", roll);
    console.log("Year:", year);
    console.log("Event:", eventName);

    form.reset();

});
