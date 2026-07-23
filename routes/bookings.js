const express = require("express")
const router = express.Router()

const Booking = require("../models/Booking")

// ----------------------
// CREATE BOOKING
// ----------------------
router.post("/", async (req, res) => {

try {

if(!req.body){
return res.status(400).json({ error: "Booking data required" })
}

const booking = new Booking(req.body)

const savedBooking = await booking.save()

res.status(201).json(savedBooking)

} catch (err) {

console.error(err)

res.status(500).json({
error: "Booking failed"
})

}

})


// ----------------------
// GET ALL BOOKINGS
// ----------------------
router.get("/", async (req,res)=>{

try{

const bookings = await Booking.find()

res.json(bookings)

}catch(err){

res.status(500).json({
error:"Failed to fetch bookings"
})

}

})


// ----------------------
// GET BOOKING BY ID
// ----------------------
router.get("/:id", async (req,res)=>{

try{

const booking = await Booking.findById(req.params.id)

if(!booking){
return res.status(404).json({error:"Booking not found"})
}

res.json(booking)

}catch(err){

res.status(500).json({
error:"Invalid booking ID"
})

}

})


// ----------------------

module.exports = router