const apiKey = "b96ccf8c05e48b1e60ca92b70a44c6a4"; 
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function checkWeather(city) {
    if(!city) {
        cityInput.classList.add('animate__animated', 'animate__headShake');
        setTimeout(() => cityInput.classList.remove('animate__animated', 'animate__headShake'), 500);
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (response.status == 404) {
            alert("City not found!");
            return;
        }

        // Reset Card Animations
        const cards = document.querySelectorAll('.sub-card');
        cards.forEach(c => { c.style.animation = 'none'; c.offsetHeight; c.style.animation = null; });

        // Update Main Card
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        document.getElementById("dateTime").innerText = new Date().toDateString();

        // Update Sub Cards
        document.getElementById("status").innerText = data.weather[0].main;
        document.getElementById("rain").innerText = (data.rain ? data.rain["1h"] || 0 : 0) + " mm";
        document.getElementById("feelsLike").innerText = Math.round(data.main.feels_like) + "°C";
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";
        document.getElementById("pressure").innerText = data.main.pressure + " hPa";
        document.getElementById("visibility").innerText = (data.visibility / 1000).toFixed(1) + " km";
        document.getElementById("clouds").innerText = data.clouds.all + "%";

        const formatTime = (unix) => new Date(unix * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        document.getElementById("sunrise").innerText = formatTime(data.sys.sunrise);
        document.getElementById("sunset").innerText = formatTime(data.sys.sunset);

    } catch (err) {
        console.error(err);
    }
}

searchBtn.addEventListener("click", () => checkWeather(cityInput.value));
cityInput.addEventListener("keypress", (e) => { if (e.key === "Enter") checkWeather(cityInput.value); });