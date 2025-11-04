import axios from "axios";

const FAKE = "https://fakestoreapi.com/products?limit=4";
const WEATHER = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchDeals() {
  const res = await axios.get(FAKE);
  return res.data.map((p) => ({
    id: `fake-${p.id}`,
    name: p.title.substring(0, 30),
    price: Math.round(p.price),
    stars: Math.round(p.rating.rate),
    img: { uri: p.image },
  }));
}

export async function fetchWeather(city, apiKey) {
  try {
    const { data } = await axios.get(WEATHER, {
      params: { q: city, appid: apiKey, units: "metric" },
    });
    return `${Math.round(data.main.temp)}°C, ${data.weather[0].description}`;
  } catch {
    return null;
  }
}