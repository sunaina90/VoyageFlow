const express = require("express")
const router = express.Router()
const axios = require("axios")

router.get("/search", async (req, res) => {

const { from, to, date, returnDate, adults, cabin } = req.query

if (!from || !to || !date) {
return res.status(400).json({ error: "Missing required parameters" })
}

try {

// STEP 1: Get token
const tokenResponse = await axios.post(
"https://test.api.amadeus.com/v1/security/oauth2/token",
`grant_type=client_credentials&client_id=MunOoAGaB3YyFibWDVy6Fu6whyhW3j4q&client_secret=U2f5jhVTQn3Ab1cO`,
{
headers: {
"Content-Type": "application/x-www-form-urlencoded"
}
}
)

const token = tokenResponse.data.access_token

// STEP 2: Parameters
let params = {
originLocationCode: from,
destinationLocationCode: to,
departureDate: date,
adults: adults || 1,
travelClass: cabin || "ECONOMY"
}

if (returnDate) {
params.returnDate = returnDate
}

// STEP 3: Call API
const response = await axios.get(
"https://test.api.amadeus.com/v2/shopping/flight-offers",
{
params,
headers: {
Authorization: `Bearer ${token}`
}
}
)

res.json(response.data)

} catch (err) {

console.log(err.response?.data || err.message)

res.status(500).json({
error: "Flight search failed"
})

}

})

module.exports = router