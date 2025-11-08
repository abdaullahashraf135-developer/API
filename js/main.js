const API_KEY = "bab354d9e7934fe0af4193620250711";

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const statusMsg = document.getElementById("statusMsg");
document.getElementById("year").textContent = new Date().getFullYear();

async function fetchWeather(city) {
    try {
        const geo = await fetch(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${city}`);
        const geoData = await geo.json();
        if (!geoData.length) {
            statusMsg.textContent = "City not found.";
            return;
        }
        const cityName = geoData[0].name;
        const res = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${cityName}&days=3&aqi=no&alerts=no`
        );
        const data = await res.json();
        renderWeather(data);
    } catch (err) {
        statusMsg.textContent = "Error loading weather.";
    }
}

function renderWeather(data) {
    document.getElementById("cw-city").textContent = data.location.name;
    document.getElementById("cw-temp").textContent = data.current.temp_c + "°C";
    document.getElementById("cw-desc").textContent = data.current.condition.text;
    document.getElementById("cw-icon").innerHTML = `<img src="https:${data.current.condition.icon}" />`;
    const day2 = data.forecast.forecastday[1].day;
    document.getElementById("day2-temp").textContent = day2.maxtemp_c + "°C";
    document.getElementById("day2-night").textContent = day2.mintemp_c + "°C";
    document.getElementById("day2-desc").textContent = day2.condition.text;
    document.getElementById("day2-icon").innerHTML = `<img src="https:${day2.condition.icon}" />`;
    const day3 = data.forecast.forecastday[2].day;
    document.getElementById("day3-temp").textContent = day3.maxtemp_c + "°C";
    document.getElementById("day3-night").textContent = day3.mintemp_c + "°C";
    document.getElementById("day3-desc").textContent = day3.condition.text;
    document.getElementById("day3-icon").innerHTML = `<img src="https:${day3.condition.icon}" />`;
}

searchForm.addEventListener("keyup", (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;
    fetchWeather(city);
});

fetchWeather("tanta");