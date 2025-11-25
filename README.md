# Weather App

A simple weather application using the OpenWeatherMap API with async/await, error handling, and localStorage.

## Features

- Async fetch with proper error handling
- Dynamic rendering using map()
- Previous searches saved in localStorage (last 5)
- Responsive design
- Real-time weather data

## Setup

1. **Get a free API key:**
   - Go to [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Go to "API keys" section in your account
   - Copy your API key (it may take 10-15 minutes to activate)

2. **Add your API key:**
   - Open `app.js`
   - Find line 1: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `YOUR_API_KEY_HERE` with your actual API key
   - Save the file

3. **Run the app:**
   - Open `index.html` in your browser
   - Search for any city to see the weather!

## Deploy to GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select branch `main` and folder `/ (root)`
4. Your app will be live at `https://yourusername.github.io/repository-name`

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- OpenWeatherMap API
- localStorage API

## Usage

1. Enter a city name in the search box
2. Click "Search" or press Enter
3. View current weather information
4. Click on previous searches to quickly reload weather data
