Weather App 🌤️

A React-based weather application that shows current weather information for any city using the Open-Meteo API, along with dynamic, natural-language advice messages.

## Features

Search weather by city name.

Displays temperature, humidity, wind speed, and weather icon.

## Dynamic advice messages that change randomly based on weather:

Rain → "Take an umbrella ☔"

Sunny → "Perfect day for a walk ☀️"

Snow → "Wear warm clothes ❄️"

Cloudy → "Might want a light jacket 🌥️"

Drizzle → "Stay dry ☔"

## Loading state while fetching weather.

Enter key or search button triggers the search.

Fully responsive design for mobile and desktop.

## Demo   

https://weatherajkal.vercel.app/

## Technologies Used

React – Frontend UI framework

Open-Meteo API – Free weather data

CSS / Flexbox – Responsive styling

JavaScript – Dynamic logic for advice messages

## How It Works

User types a city name in the search bar.

App fetches city coordinates via Open-Meteo Geocoding API.

Using the coordinates, current weather is fetched via Open-Meteo Forecast API.

Weather code is mapped to:

Icon (sun, cloud, rain, snow, drizzle)

Advice category (rainy, sunny, cloudy, snowy, drizzle)

A random advice message from the selected category is displayed.

## Future Improvements

Add 7-day weather forecast.

Include temperature unit toggle (Celsius / Fahrenheit).

Add search history for quick access.

Implement voice-based queries using a lightweight LLM or local AI.

## License

This project is open source and available under the MIT License.
