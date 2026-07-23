const express = require("express")
const router = express.Router()
const axios = require("axios")

router.get("/search", async (req, res) => {

const keyword = req.query.keyword

if(!keyword){
return res.status(400).json({ error: "Keyword is required" })
}

try {

// STEP 1: Get API token
const tokenResponse = await axios.post(
"https://test.api.amadeus.com/v1/security/oauth2/token",
`grant_type=client_credentials&client_id=MunOoAGaB3YyFibWDVy6Fu6whyhW3j4q&client_secret=U2f5jhVTQn3Ab1cO`,
{
headers:{
"Content-Type":"application/x-www-form-urlencoded"
}
}
)

const token = tokenResponse.data.access_token


// STEP 2: Search airports
const response = await axios.get(
"https://test.api.amadeus.com/v1/reference-data/locations",
{
params:{
keyword: keyword,
subType: "AIRPORT"
},
headers:{
Authorization:`Bearer ${token}`
}
}
)

res.json(response.data)

}catch(err){

console.error(err.response?.data || err.message)

res.status(500).json({
error:"Airport search failed"
})

}

})

module.exports = router

