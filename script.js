const WHATSAPP_NUMBER = "918960853144";

// 1. Booking Form to WhatsApp
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const tripType = document.getElementById("tripType").value;
  const car = document.getElementById("carSelect").value;
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;
  const date = document.getElementById("travelDate").value;
  const name = document.getElementById("customerName").value;

  const message =
    `*New Car Booking Enquiry - BABA TRAVELS*%0A%0A` +
    `*Name:* ${name}%0A` +
    `*Trip Type:* ${tripType}%0A` +
    `*Car:* ${car}%0A` +
    `*Pickup:* ${pickup}%0A` +
    `*Drop:* ${drop}%0A` +
    `*Date:* ${date}%0A%0A` +
    `Please share availability and final fare details.`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
});

// 2. Direct Car Card Booking
function bookSpecificCar(carName) {
  const message = `Hello BABA TRAVELS, I would like to book the *${carName}*. Please share availability and fare details.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}

// 3. Category Filter
function filterCars(category, btnElement) {
  const cards = document.querySelectorAll(".car-card");
  const btns = document.querySelectorAll(".filter-btn");

  btns.forEach((btn) => btn.classList.remove("active"));
  if (btnElement) {
    btnElement.classList.add("active");
  }

  cards.forEach((card) => {
    if (category === "all" || card.getAttribute("data-category").includes(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// 4. Fare Calculator
function calculateFare() {
  const rate = parseFloat(document.getElementById("calcCar").value);
  const km = parseFloat(document.getElementById("calcKm").value);
  const resultDiv = document.getElementById("calcResult");

  if (!km || km <= 0) {
    resultDiv.innerHTML = "Please enter a valid distance in KM.";
    return;
  }

  const total = rate * km;
  resultDiv.innerHTML = `Estimated Fare: ₹${total.toLocaleString("en-IN")} (${km} km × ₹${rate}/km)`;
}