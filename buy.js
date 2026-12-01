
function searchCars() {

    let search = document.getElementById("searchCar").value.toLowerCase();
    let fuel = document.getElementById("fuel").value;

    let cars = document.querySelectorAll(".car-card");

    cars.forEach(function(car) {

        let name = car.dataset.name.toLowerCase();
        let carFuel = car.dataset.fuel;

        if (name.includes(search) &&
            (fuel === "all" || fuel === carFuel)) {

            car.style.display = "block";

        } else {

            car.style.display = "none";
        }
    });
}

function viewCar(name, price) {

    alert(
        "Car Name: " + name +
        "\nPrice: ₹" + price +
        "\nThank you for choosing AutoHub!"
    );
}
