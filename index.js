fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7767&longitude=-96.7970&current_weather=true&temperature_unit=fahrenheit")
.then(function(response) {
    return response.json();
})  
.then(function(data) {
    let temperature = data.current_weather.temperature;
    let windSpeed = data.current_weather.windspeed;

    console.log("Temperature:", temperature);
    console.log("Wind Speed:", windSpeed);
  })
  .catch(function(error) {
    console.error("Error fetching weather data:", error);
  });