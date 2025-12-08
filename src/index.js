// API endpoint
const API_BASE_URL = "https://ada-weather-report-proxy-server.onrender.com";

const state = {
    city: "Seattle",
    lat: 47.615833,
    long: -122.339444,
    temp: 72
};

// Convert Kelvin to Fahrenheit
const kelvinToFahrenheit = (kelvin) => {
    return 1.8 * (kelvin - 273.15) + 32;
};

// Fetch location coordinates by city name
const fetchLocationCoordinates = () => {
    axios.get(API_BASE_URL + "/location", {
        params: {
            q: state.city
        }
    })
    .then(response => {
        console.log(response.data);
        state.lat = response.data[0].lat;
        state.long = response.data[0].lon;
        
        const latitude = document.getElementById("latitude");
        const longitude = document.getElementById("longitude");

        latitude.textContent = state.lat;
        longitude.textContent = state.long;

        fetchWeatherData(); 
    })
    .catch(error => {
        console.log("Error finding the latitude and longitude:", error.response);
    });
};

// Fetch weather data by coordinates
const fetchWeatherData = () => {
    axios.get(API_BASE_URL + "/weather", {
        params: {
            lat: state.lat,
            lon: state.long
        }
    })
    .then(response => {
        const data = response.data;
        state.temp = Math.round(kelvinToFahrenheit(data.main.temp));
        updateTemperatureDisplay();
    })
    .catch(error => {
        console.log("Error getting the weather:", error);
    });
};

// Update sky element based on selected condition
const updateSkyDisplay = () => {
    const skyElement = document.getElementById("sky");
    const skySelectElement = document.getElementById("skySelect");

    let skyEmojis = "";
    let skyCondition = skySelectElement.value;

    if (skyCondition === "Cloudy") {
        skyEmojis = "☁️☁️ ☁️ ☁️☁️ ☁️ 🌤 ☁️ ☁️☁️";
    } else if (skyCondition === "Sunny") {
        skyEmojis = "☁️     ☁️   ☁️ ☀️ ☁️  ☁️";
    } else if (skyCondition === "Rainy") {
        skyEmojis = "🌧🌈⛈🌧🌧💧⛈🌧🌦🌧💧🌧🌧";
    } else if (skyCondition === "Snowy") {
        skyEmojis = "🌨❄️🌨🌨❄️❄️🌨❄️🌨❄️❄️🌨🌨";
    }
    
    skyElement.textContent = skyEmojis;
};

// Update city name in header
const updateCityName = () => {
    const cityInput = document.getElementById("cityNameInput").value;
    const headerCityName = document.getElementById("headerCityName");
    const latitude = document.getElementById("latitude");
    const longitude = document.getElementById("longitude");
    
    state.city = cityInput;
    headerCityName.textContent = state.city;
    latitude.textContent = "";
    longitude.textContent = "";
};

// Reset city name to default
const resetCityName = () => {
    document.getElementById("cityNameInput").value = "Seattle";
    updateCityName();
    fetchLocationCoordinates()
};

// Update temperature display and landscape
const updateTemperatureDisplay = () => {
    const currentTemp = state.temp;
    let colorClass = "red";
    let landscapeEmojis = "";
    
    if (currentTemp > 80) {
        colorClass = "red";
        landscapeEmojis = "🌵__🐍_🦂_🌵🌵__🐍_🏜_🦂"; // Desert
    } else if (currentTemp > 70) {
        colorClass = "orange";
        landscapeEmojis = "🌸🌿🌼__🌷🌻🌿_☘️🌱_🌻🌷"; // Flowers
    } else if (currentTemp > 60) {
        colorClass = "yellow";
        landscapeEmojis = "🌾🌾_🍃_🪨__🛤_🌾🌾🌾_🍃"; // Grass/wheat
    } else {
        colorClass = currentTemp > 50 ? "green" : "teal";
        landscapeEmojis = "🌲🌲⛄️🌲⛄️🍂🌲🍁🌲🌲⛄️🍂🌲"; // Winter
    }
    
    document.getElementById("landscape").textContent = landscapeEmojis;
    
    const tempValueElement = document.getElementById("tempValue");
    tempValueElement.textContent = String(state.temp);
    tempValueElement.className = colorClass; 
};

const updateClock = () => {
  const now = new Date(); // Create a new Date object for the current time
  
  // Format the time
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  
  // Add leading zeros if needed
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;
  
  const timeString = `${hours}:${minutes}:${seconds}`;
  
  // Format the date
  const day = now.getDate();
  const month = now.getMonth() + 1; // getMonth() is 0-indexed
  const year = now.getFullYear();
  
  const dateString = `${day}/${month}/${year}`;
  
  // Display the time and date
  document.getElementById('currentTime').textContent = `${dateString} ${timeString}`;
};

// Increase temperature by 1
const increaseTemperature = () => {
    state.temp += 1;
    updateTemperatureDisplay();
};

// Decrease temperature by 1
const decreaseTemperature = () => {
    state.temp -= 1;
    updateTemperatureDisplay();
};

// Initialize application - set up event listeners
const initializeApp = () => {
    // Initial display
    updateClock();
    fetchLocationCoordinates()
    updateTemperatureDisplay();
    
    // Temperature controls
    document.getElementById("currentTempButton").addEventListener("click", fetchLocationCoordinates);
    document.getElementById("increaseTempControl").addEventListener("click", increaseTemperature);
    document.getElementById("decreaseTempControl").addEventListener("click", decreaseTemperature);
    
    // City name controls
    updateCityName();
    document.getElementById("cityNameInput").addEventListener("input", updateCityName);
    document.getElementById("cityNameReset").addEventListener("click", resetCityName);
    
    // Sky controls
    updateSkyDisplay();
    document.getElementById("skySelect").addEventListener("change", updateSkyDisplay);

    setInterval(updateClock, 1000); 
};

// Start the app when DOM is ready
document.addEventListener("DOMContentLoaded", initializeApp);
