const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorDiv = document.getElementById('error');
const searchHistory = document.getElementById('searchHistory');

document.addEventListener('DOMContentLoaded', () => {
    displaySearchHistory();
});

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

async function fetchWeather(city) {
    try {
        showLoading();
        hideError();
        
        const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        console.log('Fetching:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please get a valid key from openweathermap.org/api');
            } else {
                throw new Error(`Error ${response.status}: Unable to fetch weather data. Please try again.`);
            }
        }
        
        const data = await response.json();
        displayWeather(data);
        saveToHistory(city);
        cityInput.value = '';
        
    } catch (error) {
        if (error.message.includes('fetch')) {
            showError('Network error. Please check your internet connection.');
        } else {
            showError(error.message);
        }
        weatherDisplay.innerHTML = '';
    }
}

function displayWeather(data) {
    const weatherInfo = [
        { label: 'Feels Like', value: `${Math.round(data.main.feels_like)}°C` },
        { label: 'Humidity', value: `${data.main.humidity}%` },
        { label: 'Wind Speed', value: `${data.wind.speed} m/s` },
        { label: 'Pressure', value: `${data.main.pressure} hPa` }
    ];

    const weatherHTML = `
        <div class="weather-card">
            <div class="city-name">${data.name}, ${data.sys.country}</div>
            <div class="weather-description">${data.weather[0].description}</div>
            <div class="temperature">${Math.round(data.main.temp)}°C</div>
            <div class="weather-info">
                ${weatherInfo.map(info => `
                    <div class="info-item">
                        <div class="info-label">${info.label}</div>
                        <div class="info-value">${info.value}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    weatherDisplay.innerHTML = weatherHTML;
}

function saveToHistory(city) {
    let history = getSearchHistory();
    
    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
    
    history.unshift(city);
    
    history = history.slice(0, 5);
    
    localStorage.setItem('weatherSearchHistory', JSON.stringify(history));
    displaySearchHistory();
}

function getSearchHistory() {
    const history = localStorage.getItem('weatherSearchHistory');
    return history ? JSON.parse(history) : [];
}

function displaySearchHistory() {
    const history = getSearchHistory();
    
    if (history.length === 0) {
        searchHistory.innerHTML = '<p style="color: #999; font-size: 14px;">No previous searches</p>';
        return;
    }
    
    searchHistory.innerHTML = history.map(city => `
        <div class="history-item" onclick="fetchWeather('${city}')">
            ${city}
        </div>
    `).join('');
}

function showLoading() {
    weatherDisplay.innerHTML = '<div class="loading">Loading weather data...</div>';
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function hideError() {
    errorDiv.classList.remove('show');
}
