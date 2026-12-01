

function selectCar(carName) {
    document.getElementById("car").value = carName;
}

function calculatePrice() {

    let car = document.getElementById("car").value;
    let pickup = document.getElementById("pickup").value;
    let returning = document.getElementById("return").value;

    if (car === "" || pickup === "" || returning === "") {
        alert("Please fill all the details.");
        return;
    }

    let prices = {
        "Hyundai Creta": 2500,
        "Tata Nexon": 2000,
        "Mahindra Thar": 3000
    };

    let startDate = new Date(pickup);
    let endDate = new Date(returning);

    let days = Math.ceil(
        (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    if (days <= 0) {
        alert("Return date must be after pickup date.");
        return;
    }

    let total = prices[car] * days;

    document.getElementById("amount").value = total;

    document.getElementById("result").innerText =
        "Total Rental Amount: ₹" + total;

    document.getElementById("confirmButton").style.display = "block";
}

function validateBooking() {

    let amount = document.getElementById("amount").value;

    if (amount === "") {
        alert("Please calculate the rent first.");
        return false;
    }

    return true;
}


