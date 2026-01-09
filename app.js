require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const API_KEY = process.env.WEATHER_API_KEY;

app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await axios.get(url);
    res.json({
      city: response.data.name,
      temp: response.data.main.temp,
      condition: response.data.weather[0].description,
    });
  } catch (error) {
    res.status(404).json({ error: "City not found" });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Weather Server running on port ${PORT}`));


module.exports = app;
