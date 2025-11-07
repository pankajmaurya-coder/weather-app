const input = document.querySelector("#city");
const button = document.querySelector("#btn");
const output = document.querySelector("#output");


const key = "9c392639d6a314455f3a15a0f13dec11";


button.addEventListener("click", getWeather);


async function getWeather() {
  const city = input.value.trim();  
  if (city === "") {
    alert("⚠️ Please enter a valid city name!");
    return;
  }

  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${key}`;


  output.innerHTML = "⏳ Fetching weather info...";


  try {
    const response = await fetch(url);
    const data = await response.json();

    const temperature = data.main.temp;
    const description = data.weather[0].description;

    
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    
    output.innerHTML = `
      📍 <b>${city.toUpperCase()}</b><br>
      <img src="${iconUrl}" alt="Weather icon"><br>
      🌡️ Temperature: <b>${temperature}°C</b><br>
      🌥️ Condition: <b>${description}</b>
    `;
} 
catch (error) {
    output.textContent = `Could not fetch weather for ${city}.`;
    console.error('Fetch Error:', error);
}

}