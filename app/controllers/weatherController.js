import axios from "axios";

const API_KEY = "63856b672a6a47d29fb113149252306";
const BASE_URL = "http://api.weatherapi.com/v1";

export const getWeatherByQuery = async (req, res) => {
  const city = req.query.q;

  if (!city) {
    return res
      .status(400)
      .json({ error: "City name (q) is required in query param" });
  }

  try {
    const currentRes = await axios.get(`${BASE_URL}/current.json`, {
      params: { key: API_KEY, q: city, aqi: "no" },
    });

    const forecastRes = await axios.get(`${BASE_URL}/forecast.json`, {
      params: { key: API_KEY, q: city, days: 6 },
    });

    const current = currentRes.data.current;
    const location = currentRes.data.location;
    const forecast = forecastRes.data.forecast.forecastday;

    const formattedForecast = forecast.slice(1).map((day) => ({
      day: new Date(day.date).toLocaleDateString("en-IN", { weekday: "long" }),
      high: day.day.maxtemp_c,
      low: day.day.mintemp_c,
      condition: day.day.condition.text,
      iconUrl: day.day.condition.icon,
    }));

    const weatherReport = {
      city: location.name,
      region: location.region,
      country: location.country,
      temperature: current.temp_c,
      condition: current.condition.text,
      humidity: current.humidity,
      windSpeed: current.wind_kph,
      visibility: current.vis_km,
      pressure: current.pressure_mb,
      uvIndex: current.uv,
      feelsLike: current.feelslike_c,
      forecast: formattedForecast,
    };

    res.json(weatherReport);
  } catch (error) {
    console.error(
      "Weather fetch error:",
      error.response?.data || error.message
    );
    return res.status(error.response?.status || 500).json({
      error:
        error.response?.data?.error?.message ||
        "City not found or weather data unavailable.",
    });
  }
};
