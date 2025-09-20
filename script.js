
// Function to get weather from console
async function getWeather(city) {
  if (!city) {
    console.log('Please provide a city name.');
    return;
  }
  console.log(`Fetching weather data for ${city}...`);
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    if (!response.ok) {
      const errorMsg = data && data.message ? data.message : 'City not found';
      console.log(`Error: ${errorMsg}`);
      return;
    }
    const temp = data.main.temp;
    console.log(`The weather in ${city} is ${temp}°C`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}


// Replace with your OpenWeatherMap API key
 const API_KEY = '6434e3ab2a796574bffc73858d14f2ff';

document.getElementById('getWeatherBtn').addEventListener('click', async () => {
  const city = document.getElementById('cityInput').value.trim();
  const result = document.getElementById('result');
  console.log(`[WeatherApp] Button clicked. Raw input: ${city}`);

  if (!city) {
    result.textContent = 'Please enter a city name.';
    return;
  }

  result.textContent = 'Fetching weather data...';
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    if (!response.ok) {
      // Show API error message if available
      const errorMsg = data && data.message ? data.message : 'City not found';
      result.textContent = `Error: ${errorMsg}`;
      // Mock fallback for demonstration
      const mockData = { 'Navsari': 25 };
      if (mockData[city]) {
        console.log(`[WeatherApp] Using mock data for ${city}: ${mockData[city]}`);
        result.textContent = `The weather in ${city} is ${mockData[city]}°C (mock)`;
      }
      return;
    }
    const temp = data.main.temp;
    result.textContent = `The weather in ${city} is ${temp}°C`;
  } catch (error) {
    result.textContent = `Error: ${error.message}`;
  }
});

