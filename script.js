// ✅ Your OpenWeatherMap API Key
const apiKey = "5abaeb654dfb60298ea3306eb101e478";

// ✅ DOM elements
const weatherInfo = document.getElementById("weatherInfo");
const cityNameEl = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const descriptionEl = document.getElementById("description");
const temperatureEl = document.getElementById("temperature");
const detailsEl = document.getElementById("details");

const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

// ✅ When "Search" button is clicked
searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    getWeatherByCity(city);
  } else {
    alert("Please enter a city name!");
  }
});

// ✅ When "Use My Location" button is clicked
locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByCoords(lat, lon);
      },
      () => alert("Unable to get your location.")
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

// ✅ Fetch weather by city name
async function getWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;
  fetchWeatherData(url);
}

// ✅ Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchWeatherData(url);
}

// ✅ Fetch and handle data
async function fetchWeatherData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Error fetching weather data. Please try again.");
  }
}

// ✅ Display weather data on page
function displayWeather(data) {
  const { name, main, weather, wind } = data;

  cityNameEl.textContent = name;
  descriptionEl.textContent =
    weather[0].description.charAt(0).toUpperCase() +
    weather[0].description.slice(1);
  temperatureEl.textContent = `🌡️ ${Math.round(main.temp)}°C`;
  detailsEl.textContent = `Feels like: ${Math.round(
    main.feels_like
  )}°C | Humidity: ${main.humidity}% | Wind: ${wind.speed} m/s`;

  weatherIcon.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  weatherIcon.alt = weather[0].description;

  weatherInfo.style.display = "block";
}
