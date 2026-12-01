
window.onload = function () {

    let params = new URLSearchParams(window.location.search);

    let name = params.get("name");

    if (name) {
        document.getElementById("userMenu").innerHTML =
            "Welcome, " + name +
            ' | <a href="http://localhost:8082/AutoHub/LogoutServlet">Logout</a>';
    }

};
