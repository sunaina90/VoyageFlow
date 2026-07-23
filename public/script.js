// -----------------------------
// FLIGHT SEARCH
// -----------------------------

async function searchFlights(){

const from = document.getElementById("from").value
const to = document.getElementById("to").value
const date = document.getElementById("date").value
const returnDate = document.getElementById("returnDate").value
const cabin = document.getElementById("cabin").value
const adults = document.getElementById("adults").value

let url = `/api/flights/search?from=${from}&to=${to}&date=${date}&cabin=${cabin}&adults=${adults}`

if(returnDate){
url += `&returnDate=${returnDate}`
}

try{

const response = await fetch(url)

if(!response.ok){
throw new Error("API error")
}

const data = await response.json()

if(!data.data || data.data.length === 0){
document.getElementById("flightResults").innerHTML = "No flights found"
return
}

let html = ""

data.data.forEach(flight => {

let departureSegments = flight.itineraries[0].segments
let departureRoute = ""

departureSegments.forEach(seg=>{

departureRoute += `
<div>
<strong>${seg.departure.iataCode}</strong> ➜ <strong>${seg.arrival.iataCode}</strong>
(${seg.carrierCode}${seg.number})
</div>
`

})

let returnRoute = ""

if(flight.itineraries.length > 1){

let returnSegments = flight.itineraries[1].segments

returnSegments.forEach(seg=>{

returnRoute += `
<div>
<strong>${seg.departure.iataCode}</strong> ➜ <strong>${seg.arrival.iataCode}</strong>
(${seg.carrierCode}${seg.number})
</div>
`

})

}

html += `
<div class="flight-card">

<h3>Departure Flight</h3>

${departureRoute}

<p>Duration: ${flight.itineraries[0].duration}</p>

${
returnRoute ? `
<h3>Return Flight</h3>

${returnRoute}

<p>Duration: ${flight.itineraries[1].duration}</p>
` : ""
}

<p class="price">₹${flight.price.total}</p>

<button onclick='bookFlight(${JSON.stringify(flight)}, "${from}", "${to}")'>
Book Flight
</button>

</div>
`

})

document.getElementById("flightResults").innerHTML = html

}catch(err){

console.error(err)

document.getElementById("flightResults").innerHTML = "Error loading flights"

}

}


// -----------------------------
// BOOK FLIGHT FUNCTION
// -----------------------------

async function bookFlight(flight, from, to){

try{

const bookingData = {
from: from,
to: to,
price: flight.price.total,
flightDetails: flight
}

const response = await fetch("/api/bookings",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(bookingData)
})

const booking = await response.json()

// redirect to booking page
window.location.href = `booking.html?id=${booking._id}`

}catch(err){

console.error(err)
alert("Booking failed")

}

}


// -----------------------------
// AIRPORT AUTOCOMPLETE
// -----------------------------

async function searchAirports(inputId){

const keyword = document.getElementById(inputId).value

if(keyword.length < 2) return

try{

const response = await fetch(`/api/airports/search?keyword=${keyword}`)
const data = await response.json()

let list = ""

data.data.forEach(airport=>{

list += `
<option value="${airport.iataCode}">
${airport.name} (${airport.iataCode})
</option>
`

})

document.getElementById(inputId + "List").innerHTML = list

}catch(err){

console.log("Airport search error", err)

}

}


// -----------------------------
// HOTEL FETCH
// -----------------------------

async function getHotels(){

try{

const response = await fetch("/api/hotels")

const hotels = await response.json()

let html=""

hotels.forEach(hotel=>{

html += `
<div class="result">

<h3>${hotel.name}</h3>

<p>City: ${hotel.city}</p>

<p>Price: ₹${hotel.price}</p>

<p>Rating: ${hotel.rating}</p>

<img src="${hotel.image}" width="200">

</div>
`

})

document.getElementById("hotelResults").innerHTML = html

}catch(err){

document.getElementById("hotelResults").innerHTML="Error loading hotels"

}

}