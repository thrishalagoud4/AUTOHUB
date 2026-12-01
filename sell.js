
function sellCar(event) {

    let carName = document.getElementById("carName").value.trim();
    let year = document.getElementById("year").value;
    let fuel = document.getElementById("fuel").value;
    let price = document.getElementById("price").value;
    let description = document.getElementById("description").value.trim();

    let image = document.getElementById("image");

    if (carName === "" || year === "" || fuel === "" ||
        price === "" || description === "" || image.files.length === 0) {

        alert("Please fill all car details!");
        event.preventDefault();
        return false;
    }

    return true;
}
