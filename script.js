const vehicleGrid = document.querySelector(".vehical-grid");
const sortSelect = document.getElementById("sortSelect");

const pickupDate = document.getElementById("pickupDate");
const returnDate = document.getElementById("returnDate");


const categoryButtons = document.querySelectorAll(
    ".category-bar button[data-category]"
);

const vehicleCards = Array.from(
    document.querySelectorAll(".vehical-card")
);

// Filter vehicles by category

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("category-active");
            btn.classList.add("category");
        });

        this.classList.add("category-active");
        this.classList.remove("category");

        const selectedCategory = this.dataset.category;

        vehicleCards.forEach(card => {

            const vehicleCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === vehicleCategory ||
                (selectedCategory === "cars" &&
                    (vehicleCategory === "car" || vehicleCategory === "van"))
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});

//sort vehcals

sortSelect.addEventListener("change", function () {

    const sortValue = this.value;

    const sortedCards = [...vehicleCards];

    if (sortValue === "price-asc") {

        sortedCards.sort((a, b) => {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });

    } else if (sortValue === "price-desc") {

        sortedCards.sort((a, b) => {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });

    } else if (sortValue === "rating-desc") {

        sortedCards.sort((a, b) => {
            return Number(b.dataset.rating) - Number(a.dataset.rating);
        });

    }

    sortedCards.forEach(card => {
        vehicleGrid.appendChild(card);
    });

});

//calculate rental dates

function calculateRentalDays() {

    const pickup = new Date(pickupDate.value + "T00:00:00");
    const returning = new Date(returnDate.value + "T00:00:00");

    if (!pickupDate.value || !returnDate.value) {
        return 0;
    }

    const difference = returning - pickup;

    const days = difference / (1000 * 60 * 60 * 24);

    if (days <= 0) {
        return 0;
    }

    return days;
}

//update rental prices

function updateVehiclePrices() {

    if (!pickupDate.value || !returnDate.value) {
        return;
    }

    const rentalDays = calculateRentalDays();

    if (rentalDays <= 0) {
        alert("Please select a valid return date after the pickup date.");
        return;
    }

    vehicleCards.forEach(card => {

        const totalPrice = Number(card.dataset.price);
        const dailyPrice = totalPrice / 4;

        const newTotal = dailyPrice * rentalDays;

        const totalElement = card.querySelector(".price-row strong");

        totalElement.innerHTML =
            "$" + newTotal.toFixed(2) +
            "<small>Total for " + rentalDays + " Days</small>";

    });

}

// updates prices when dates change

pickupDate.addEventListener("change", updateVehiclePrices);
returnDate.addEventListener("change", updateVehiclePrices);

//booking button

const bookButtons = document.querySelectorAll(".book-button");

bookButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".vehical-card");

        const vehicleName = card.querySelector("h2").textContent;

        const selectedPlace = document.getElementById("select-place").value;

        const rentalDays = calculateRentalDays();

        if (rentalDays <= 0) {
            alert("Please select valid pickup and return dates first.");
            return;
        }

        const totalPrice = Number(card.dataset.price) / 4 * rentalDays;

        alert(
            "Booking Details\n\n" +
            "Vehicle: " + vehicleName + "\n" +
            "Pickup Hub: " + selectedPlace + "\n" +
            "Pickup Date: " + pickupDate.value + "\n" +
            "Return Date: " + returnDate.value + "\n" +
            "Rental Days: " + rentalDays + "\n" +
            "Total Price: $" + totalPrice.toFixed(2)
        );

    });

});