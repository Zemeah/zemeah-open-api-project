
//Fetch the Current weather for Dallas, Texas
function fetchCurrentWeather() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7767&longitude=-96.7970&current_weather=true&temperature_unit=fahrenheit")
    .then(function(response) {
      return response.json();
  })  
    .then(function(data) {
      let temperature = data.current_weather.temperature;
      let windSpeed = data.current_weather.windspeed;

      displayWeather(temperature, windSpeed);
  })
    .catch(function(error) {
      console.error("Error fetching weather data:", error);
  });
}

//Display the current weather for Dallas
function displayWeather(temp,wind) {
  let container = document.getElementById("weather-container");

  container.innerHTML = `
  <div class="weather-card">
  <h2>Dallas Weather</h2>
  <p><strong>Temperature:</strong> ${temp} °F</p>
  <p><strong>Wind Speed</strong> ${wind} mph</p>
  </div>
  `;
}

//Fetch a 3-day forecast for Dallas
function fetchForecast() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7767&longitude=-96.7970&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=auto")
    .then(function (response) {
      return response.json();
    })
    .then(function(data) {
      displayForecast(data.daily);
    })
    .catch(function(error) {
      console.error("Error fetching forecast data:",error);
    })
}

//Display the 3-day forecast
function displayForecast(daily) {
  let container = document.getElementById("weather-container");

  container.innerHTML = "<h2>3-Day Forecast</h2>";

  for (let i = 0; i < 3; i++) {
    container.innerHTML += `
      <div class="weather-card">
        <p><strong>Date:</strong> ${daily.time[i]}</p>
        <p>High: ${daily.temperature_2m_max[i]}°F</p>
        <p>Low: ${daily.temperature_2m_min[i]}°F</p>
      </div>
    `;
  }
}

//Add event listeners to buttons(Switches weather and forecast)

document.getElementById("weatherBtn")
  .addEventListener("click", fetchCurrentWeather);

document.getElementById("forecastBtn")
  .addEventListener("click", fetchForecast);