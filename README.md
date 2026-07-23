# TravelApp
A one stop solution to all travel related searches and bookings

# About

TravelApp is a full-stack travel booking application that lets users search for flights and hotels, view airport information, and manage bookings, all from a single interface.

# Tech Stack

Backend: Node.js, Express
Database: MongoDB (via Mongoose)
Frontend: HTML, CSS, JavaScript (vanilla)
Other: Axios, CORS


# Features
Flight search
Hotel search and booking
Airport lookup
Booking management


# Project Structure
TravelApp/ <br>

├── models/          # Mongoose schemas (Booking, Hotel, User)<br>
├── routes/          # Express API routes (flights, hotels, airports, bookings)<br>
├── public/          # Frontend static files (HTML, CSS, JS)<br>
├── server.js        # App entry point<br>
└── package.json<br>


# Getting Started
# Prerequisites
Node.js installed
MongoDB installed and running locally

# Installation
1. Clone the repository 

   git clone https://github.com/<your-username>/TravelApp.git
   cd TravelApp
   
2. Install dependencies

   npm install
   
3. Make sure MongoDB is running locally on the default port (27017)
4. Start the server

   npm start
   
5. Open your browser and go to http://localhost:5000
   
# API Routes
| Method | Endpoint      |	Description     |
|--------|---------------|------------------|
|   GET	 | /api/flights  |	Get flight data |
|   GET	 | /api/hotels	 | Get hotel data |
|   GET	 | /api/airports | Get airport data |
|   GET	 | /api/bookings | Get/manage bookings |


# License
This project is licensed under the MIT License.
