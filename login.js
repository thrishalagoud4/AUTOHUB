// Login Function
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter email and password.");
        return;
    }

    alert("Login successful!");

    document.getElementById("result").innerText =
        "Welcome back to AutoHub!";
}


// Registration Function
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all the details.");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    alert("Registration completed successfully!");

    document.getElementById("result").innerText =
        "Welcome to AutoHub, " + name + "!";

    document.querySelectorAll("form")[1].reset();
}