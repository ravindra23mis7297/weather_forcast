function getWeather(){
    const apiKey = "09016de0b908913573290a5532c43f2c"; // Replace with your own API key if needed
    const city = document.getElementById('city').value;

    if (!city) {
        alert("Please enter a city");
        return;
    }

    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}`;

    fetch(currentWeatherUrl)
        .then(response => response.json())
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            console.error('Error fetching current weather data.', error);
            alert('Error fetching current weather data.');
        });

    fetch(forecastUrl)
        .then(response => response.json())
        .then(data => {
            displayHourlyForecast(data.list);
        })
        .catch(error => {
            console.error('Error fetching forecast data.', error);
            alert('Error fetching forecast data.');
        });
}

function displayWeather(data) {
    const tempDiv = document.getElementById('temp-div');
    const weatherDiv = document.getElementById('weather-info');
    const weatherIcon = document.getElementById('weather-icon');
    const forecastDiv = document.getElementById('hourly-forecast');

    tempDiv.innerHTML = '';
    weatherDiv.innerHTML = '';
    forecastDiv.innerHTML = '';

    if (data.cod === '404') {
        weatherDiv.innerHTML = `<p>${data.message}</p>`;
    } else {
        const description = data.weather[0].description;
        const cityName = data.name;
        const temperature = Math.round(data.main.temp - 273.15);
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        tempDiv.innerHTML = `<p>${temperature}℃</p>`;
        weatherDiv.innerHTML = `<p>${cityName}</p><p>${description}</p>`;
        weatherIcon.src = iconUrl;
        weatherIcon.alt = description;
        showImage();
    }
}

function displayHourlyForecast(hourlyData) {
    const forecastDiv = document.getElementById('hourly-forecast');
    const next24Hours = hourlyData.slice(0, 8);

    next24Hours.forEach(item => {
        const dateTime = new Date(item.dt * 1000);
        const hour = dateTime.getHours();
        const temperature = Math.round(item.main.temp - 273.15);
        const iconCode = item.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const hourlyItemHtml = `
            <div class='hourly-item'>
                <span>${hour}:00</span>
                <img src="${iconUrl}" alt="Hourly Weather Icon">
                <span>${temperature}℃</span>
            </div>
        `;

        forecastDiv.innerHTML += hourlyItemHtml;
    });
}

function showImage() {
    const weatherIcon = document.getElementById('weather-icon');
    weatherIcon.style.display = 'block';
}
