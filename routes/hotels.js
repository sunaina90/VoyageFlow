const express = require("express")
const router = express.Router()
const Hotel = require("../models/Hotel")

// ----------------------
// ADD HOTEL
// ----------------------
router.post("/add", async (req, res) => {

try {

const hotel = new Hotel(req.body)

const savedHotel = await hotel.save()

res.status(201).json(savedHotel)

} catch (err) {

console.error(err)

res.status(500).json({
error: "Failed to add hotel"
})

}

})


// ----------------------
// GET ALL HOTELS
// ----------------------
router.get("/", async (req, res) => {

try {

const hotels = await Hotel.find()

res.json(hotels)

} catch (err) {

res.status(500).json({
error: "Failed to fetch hotels"
})

}

})

module.exports = router