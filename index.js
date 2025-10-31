let trips = [
  {
    destination: "Odesa - Kyiv",
    tripDate: "2025-10-30",
    numberOfSeats: 27,
    ticketPrice: 52,
  },

  {
    destination: "Odesa - Kyiv",
    tripDate: "2025-11-03",
    numberOfSeats: 29,
    ticketPrice: 43,
  },
];

let checkBtn = document.getElementById("check");
let tripTemplate = document.querySelector("#trip-template");
let ticketTemplate = document.querySelector("#my-tickets");
let currentTrip;
let totalPrice = 0;

function RemoveSeats() {
  const seatsList = document.querySelector("#seats-list");
  if (seatsList && seatsList.parentElement) seatsList.parentElement.remove();

  totalPrice = 0;
  const priceText = document.getElementById("total-price");
   priceText.textContent = totalPrice;
  
}

function DisplaySeats(seatsCount) {
  var tripTemplateClone = tripTemplate.content.cloneNode(true);
  let seatsList = tripTemplateClone.querySelector("#seats-list");

  for (let i = 0; i < seatsCount; i++) {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList = "seats";
    checkbox.id = `seat-${i + 1}`;
    checkbox.name = "seat";
    checkbox.value = i + 1;

    const label = document.createElement("label");
    label.htmlFor = `seat-${i + 1}`;
    label.textContent = `${i + 1}`;

    seatsList.appendChild(checkbox);
    seatsList.appendChild(label);
  }
  document.body.appendChild(tripTemplateClone);
}

document.getElementById("search-form").addEventListener("submit", function (e) {
  RemoveSeats();
  e.preventDefault();
  const destination = document.getElementById("destination-selection").value;
  const date = document.getElementById("trip-date").value;

  let tripClone = tripTemplate.cloneNode(true);
  for (let i = 0; i < trips.length; i++) {
    if (trips[i].tripDate == date && trips[i].destination == destination) {
      currentTrip = trips[i];
      DisplaySeats(trips[i].numberOfSeats);
      return;
    }
  }
  alert("No available trips!");
});

document.getElementById("check-price").addEventListener("click", function () {
  const checkboxes = document.querySelectorAll('input[name="seat"]:checked');

  let seats = "";
  for (let i = 0; i < checkboxes.length; i++) {
    seats += checkboxes[i].value + ", ";
    totalPrice += currentTrip.ticketPrice;
  }

  document.getElementById("total-price").textContent = totalPrice;
});

document.getElementById("book").addEventListener("click", function () {
  
  const checkboxes = document.querySelectorAll('input[name="seat"]:checked');

  for (let i = 0; i < checkboxes.length; i++) {
    let ticketTemplateClone = ticketTemplate.content.cloneNode(true);

    const ticketsBody = document.getElementById("tickets-body");
    ticketTemplateClone.querySelector(".destination").textContent = currentTrip.destination;
    ticketTemplateClone.querySelector(".date").textContent = currentTrip.tripDate;
    ticketTemplateClone.querySelector(".seat").textContent = checkboxes[i].value;
    ticketTemplateClone.querySelector(".price").textContent = currentTrip.ticketPrice;

    RemoveSeats();
    ticketsBody.appendChild(ticketTemplateClone);
  }
});
