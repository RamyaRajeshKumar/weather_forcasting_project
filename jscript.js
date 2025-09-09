const API_KEY = "db92cfc83bd667a960ace67dc9b9b711"; // Replace with your key
const locationInput = document.getElementById("locationInput");
const suggestionsBox = document.getElementById("suggestions");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

// Sample list of countries/cities for autocomplete
const locations = ["Germany", "France", "United States", "India", "Canada", "Berlin", "Paris", "London", "New York", "Tokyo", "Sydney"];

// Show suggestions as user types
locationInput.addEventListener("input", () => {
  const query = locationInput.value.toLowerCase();
  suggestionsBox.innerHTML = "";
  if (query) {
    const filtered = locations.filter(loc => loc.toLowerCase().includes(query));
    if (filtered.length > 0) {
      suggestionsBox.style.display = "block";
      filtered.forEach(loc => {
        const div = document.createElement("div");
        div.textContent = loc;
        div.addEventListener("click", () => {
          locationInput.value = loc;
          suggestionsBox.style.display = "none";
        });
        suggestionsBox.appendChild(div);
      });
    } else {
      suggestionsBox.style.display = "none";
    }
  } else {
    suggestionsBox.style.display = "none";
  }
});

// Fetch weather when Search button is clicked
searchBtn.addEventListener("click", async () => {
  const city = locationInput.value.trim();
  if (!city) {
    alert("Please enter a city or country");
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
});

function displayWeather(data) {
  document.body.classList.add('bg-changed');
  const weatherBox = document.getElementById('weatherResult');
  weatherBox.classList.add('solid-bg');
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherBox.innerHTML = `
    <h3>${data.name}, ${data.sys.country}</h3>
    <img src="${iconUrl}" alt="${data.weather[0].main}" style="width:80px;height:80px;" />
    <p><img src="https://img.icons8.com/fluency/48/temperature.png" alt="Temperature" style="width:24px;vertical-align:middle;"> <strong>Temperature:</strong> ${data.main.temp} °C</p>
    <p><img src="https://img.icons8.com/fluency/48/partly-cloudy-day--v2.png" alt="Condition" style="width:24px;vertical-align:middle;"> <strong>Condition:</strong> ${data.weather[0].description}</p>
    <p><img src="https://img.icons8.com/fluency/48/hygrometer.png" alt="Humidity" style="width:24px;vertical-align:middle;"> <strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><img src="https://img.icons8.com/fluency/48/wind.png" alt="Wind Speed" style="width:24px;vertical-align:middle;"> <strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;

  // Elegant gradient backgrounds based on weather
  const main = data.weather[0].main.toLowerCase();
  let bgGradient = '';
  if (main.includes('clear')) {
    bgGradient = 'linear-gradient(135deg, #fceabb 0%, #f8b500 100%)'; // sunny
  } else if (main.includes('cloud')) {
    bgGradient = 'linear-gradient(135deg, #d7d2cc 0%, #304352 100%)'; // cloudy
  } else if (main.includes('rain')) {
    bgGradient = 'linear-gradient(135deg, #4e54c8 0%, #8f94fb 100%)'; // rainy
  } else if (main.includes('snow')) {
    bgGradient = 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)'; // snowy
  } else if (main.includes('thunder')) {
    bgGradient = 'linear-gradient(135deg, #232526 0%, #414345 100%)'; // thunderstorm
  } else {
    bgGradient = 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)'; // default
  }
  document.body.style.background = bgGradient;
}

// On page load, ensure background image is visible and weatherResult is transparent
window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.remove('bg-changed');
  document.getElementById('weatherResult').classList.remove('solid-bg');
});
