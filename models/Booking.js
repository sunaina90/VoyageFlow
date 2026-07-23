const mongoose = require("mongoose")

const BookingSchema = new mongoose.Schema({

from: String,
to: String,

price: Number,

flightDetails: Object,

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Booking",BookingSchema)