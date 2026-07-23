const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

// ----------------------
// MIDDLEWARE
// ----------------------

app.use(cors())
app.use(express.json())

// Serve frontend
app.use(express.static("public"))


// ----------------------
// MONGODB CONNECTION
// ----------------------

mongoose.connect("mongodb://127.0.0.1:27017/travelapp")

.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err))


// ----------------------
// API ROUTES
// ----------------------

app.use("/api/flights", require("./routes/flights"))
app.use("/api/hotels", require("./routes/hotels"))
app.use("/api/airports", require("./routes/airports"))
app.use("/api/bookings", require("./routes/bookings"))


// ----------------------
// DEFAULT ROUTE (TEST)
// ----------------------

app.get("/", (req, res) => {
  res.send("Travel App Backend Running")
})


// ----------------------
// SERVER
// ----------------------

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000")
})