document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const loader = document.getElementById('loader');
    const weatherContainer = document.getElementById('weather-container');
    const locationElement = document.getElementById('location');
    const currentDateElement = document.getElementById('current-date');
    const currentIconElement = document.getElementById('current-icon');
    const currentTempElement = document.getElementById('current-temp');
    const currentConditionElement = document.getElementById('current-condition');
    const tempHighElement = document.getElementById('temp-high');
    const tempLowElement = document.getElementById('temp-low');
    const hourlyForecastElement = document.getElementById('hourly-forecast');
    const dailyForecastElement = document.getElementById('daily-forecast');
    const humidityElement = document.getElementById('humidity');
    const windElement = document.getElementById('wind');
    const sunriseElement = document.getElementById('sunrise');
    const sunsetElement = document.getElementById('sunset');
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // Default city
    let currentCity = 'New York';

    // Initialize the app
    init();

    // Event Listeners
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Functions
    function init() {
        fetchWeatherData(currentCity);
        setCurrentDate();
    }

    function handleSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            currentCity = searchTerm;
            fetchWeatherData(currentCity);
            searchInput.value = '';
        }
    }

    function setCurrentDate() {
        const now = new Date();
        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        currentDateElement.textContent = now.toLocaleDateString('en-US', options);
    }

    function switchTab(tabId) {
        // Update active tab button
        tabButtons.forEach(button => {
            if (button.getAttribute('data-tab') === tabId) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        // Show active tab content
        tabContents.forEach(content => {
            if (content.id === `${tabId}-tab`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }

    async function fetchWeatherData(city) {
        showLoader();

        try {
            // In a real app, you would fetch data from a weather API
            // For this demo, we'll use mock data
            setTimeout(() => {
                const weatherData = generateMockWeatherData(city);
                updateUI(weatherData);
                hideLoader();
            }, 1000);
        } catch (error) {
            console.error('Error fetching weather data:', error);
            hideLoader();
            // Show error message to user
            alert('Failed to fetch weather data. Please try again.');
        }
    }

    function showLoader() {
        loader.style.display = 'flex';
        weatherContainer.style.display = 'none';
    }

    function hideLoader() {
        loader.style.display = 'none';
        weatherContainer.style.display = 'block';
    }

    function updateUI(data) {
        // Update current weather
        locationElement.textContent = data.location;
        currentIconElement.src = getWeatherIcon(data.current.condition);
        currentIconElement.alt = data.current.condition;
        currentTempElement.textContent = `${data.current.temp}°`;
        currentConditionElement.textContent = data.current.condition;
        tempHighElement.textContent = `${data.current.high}°`;
        tempLowElement.textContent = `${data.current.low}°`;

        // Update hourly forecast
        hourlyForecastElement.innerHTML = '';
        data.hourly.forEach(hour => {
            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item';
            hourlyItem.innerHTML = `
                <div class="hourly-time">${hour.time}</div>
                <img class="hourly-icon" src="${getWeatherIcon(hour.condition)}" alt="${hour.condition}">
                <div class="hourly-temp">${hour.temp}°</div>
                <div class="hourly-precip">💧 ${hour.precipitation}%</div>
            `;
            hourlyForecastElement.appendChild(hourlyItem);
        });

        // Update daily forecast
        dailyForecastElement.innerHTML = '';
        data.daily.forEach(day => {
            const dailyItem = document.createElement('div');
            dailyItem.className = 'daily-item';
            dailyItem.innerHTML = `
                <div class="daily-day">${day.day}</div>
                <div class="daily-condition">
                    <img class="daily-icon" src="${getWeatherIcon(day.condition)}" alt="${day.condition}">
                    <span>${day.condition}</span>
                </div>
                <div class="daily-precip">💧 ${day.precipitation}%</div>
                <div class="daily-temp">
                    <span class="daily-high">${day.high}°</span>
                    <span class="daily-low">${day.low}°</span>
                </div>
            `;
            dailyForecastElement.appendChild(dailyItem);
        });

        // Update weather details
        humidityElement.textContent = `${data.details.humidity}%`;
        windElement.textContent = `${data.details.wind} mph`;
        sunriseElement.textContent = data.details.sunrise;
        sunsetElement.textContent = data.details.sunset;
    }

    function getWeatherIcon(condition) {
        // In a real app, you would use actual weather icons
        // For this demo, we'll use placeholder SVGs
        const conditions = {
            'Sunny': 'placeholder.svg',
            'Partly Cloudy': 'placeholder.svg',
            'Cloudy': 'placeholder.svg',
            'Rainy': 'placeholder.svg'
        };
        
        return conditions[condition] || 'placeholder.svg';
    }

    // Mock data generator function
    function generateMockWeatherData(city) {
        const now = new Date();
        const currentTemp = Math.floor(Math.random() * 20) + 60; // 60-80°F
        
        // Generate hourly forecast
        const hourly = Array.from({ length: 24 }, (_, i) => {
            const hourTime = new Date(now);
            hourTime.setHours(now.getHours() + i);
            return {
                time: hourTime.getHours() % 12 === 0 ? '12 PM' : `${hourTime.getHours() % 12} ${hourTime.getHours() >= 12 ? 'PM' : 'AM'}`,
                temp: currentTemp + Math.floor(Math.random() * 10) - 5,
                condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
                precipitation: Math.floor(Math.random() * 100),
            };
        });

        // Generate daily forecast
        const daily = Array.from({ length: 7 }, (_, i) => {
            const dayDate = new Date(now);
            dayDate.setDate(now.getDate() + i);
            const dayName = i === 0 ? 'Today' : dayDate.toLocaleDateString('en-US', { weekday: 'short' });
            return {
                day: dayName,
                high: currentTemp + Math.floor(Math.random() * 10),
                low: currentTemp - Math.floor(Math.random() * 10),
                condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
                precipitation: Math.floor(Math.random() * 100),
            };
        });

        return {
            location: city,
            current: {
                temp: currentTemp,
                high: currentTemp + 5,
                low: currentTemp - 8,
                condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
            },
            hourly,
            daily,
            details: {
                humidity: Math.floor(Math.random() * 50) + 30,
                wind: Math.floor(Math.random() * 20) + 5,
                sunrise: '6:45 AM',
                sunset: '7:30 PM',
            }
        };
    }
});