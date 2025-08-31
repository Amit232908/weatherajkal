import React, { useState, useEffect } from 'react'
import "./Weather.css"

// Import weather icons and other assets
import search_icon from "../assets/search.png"
import clear_icon from "../assets/clear.png"
import cloud_icon from "../assets/cloud.png"
import drizzle_icon from "../assets/drizzle.png"
import humidity_icon from "../assets/humidity.png"
import rain_icon from "../assets/rain.png"
import snow_icon from "../assets/snow.png"
import wind_icon from "../assets/wind.png"

// Main functional React Component
const Weather = () => {
  // ----------------------------
  // STATE VARIABLES
  // ----------------------------
  const [city, setCity] = useState("India") // Stores user input for city
  const [weather, setWeather] = useState(null) // Stores current weather data
  const [loading, setLoading] = useState(false) // Loading state for API fetch

  // Rotating weather message index (every 5 seconds).
  const [messageIndex, setMessageIndex] = useState(0)

  // ----------------------------
  // WEATHER DESCRIPTIONS
  // ----------------------------
  const weatherDescriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Snow fall",
    73: "Snow fall",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Rain showers",
    81: "Rain showers",
    82: "Violent rain showers",
    85: "Snow showers",
    86: "Snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Thunderstorm with hail"
  }

  // ----------------------------
  // FRIENDLY WEATHER MESSAGES
  // ----------------------------
  const weatherMessages = {
    clear: [
      "Hey! Sunny outside, enjoy your day 😎",
      "Looking bright! Perfect time to go out 🌞",
      "Clear sky today, don’t forget your sunglasses!😎",
      "Sun is out, have fun outside ☀️",
      "Beautiful day! Go for a walk 🚶"
    ],
    cloudy: [
      "Hey! Cloudy today, stay cheerful ☁️",
      "Looks a bit gloomy, smile anyway 🌤️",
      "Clouds above, perfect cozy day indoors 🏠",
      "Cloudy sky, enjoy your day ✨",
      "Cool breeze today, stay relaxed!🌞"
    ],
    drizzle: [
      "Hey! Light drizzle, carry a small umbrella 🌦️",
      "Drizzling outside, enjoy the fresh air ☔",
      "Soft rain today, perfect for a walk 🚶‍♂️",
      "Light drizzle, stay cozy 🌧️",
      "Drizzle alert! Don’t forget your raincoat!🌧️"
    ],
    rain: [
      "Hey! It’s rainy, carry your umbrella 🌧️",
      "Rainy today, stay dry ☔",
      "Don’t forget your raincoat!🌧️",
      "Perfect day for hot coffee ☕",
      "Roads wet, drive safe 🚗"
    ],
    snow: [
      "Hey! Snow outside, stay warm ❄️",
      "Snowy day, bundle up 🧣",
      "Snow is magical today ✨",
      "Perfect day for hot chocolate ☕",
      "Enjoy the snow, stay cozy!❄️"
    ]
  }

  // ----------------------------
  // FUNCTION: GET WEATHER ICON
  // ----------------------------
  const getWeatherIcon = (code) => {
    const c = Number(code)
    if (c === 0) return clear_icon
    if ([1, 2, 3].includes(c)) return cloud_icon
    if ([45, 48, 51, 53, 55, 56, 57].includes(c)) return drizzle_icon
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(c)) return rain_icon
    if ([71, 73, 75, 77, 85, 86].includes(c)) return snow_icon
    if ([95, 96, 99].includes(c)) return rain_icon
    return cloud_icon // fallback
  }

  // ----------------------------
  // FUNCTION: GET MESSAGE CATEGORY
  // ----------------------------
  // Maps weather code to friendly message category
  const getMessageCategory = (code) => {
    if (code === 0) return "clear"
    if ([1, 2, 3].includes(code)) return "cloudy"
    if ([45, 48, 51, 53, 55, 56, 57].includes(code)) return "drizzle"
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain"
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow"
    return "cloudy" // fallback
  }

  // ----------------------------
  // FUNCTION: FETCH WEATHER DATA
  // ----------------------------
  const fetchWeather = async (lat = null, lon = null) => {
    try {
      setLoading(true)
      let latitude, longitude, name, country

      if (lat && lon) {
        // Reverse geocoding if latitude & longitude provided
        const revRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1`
        )
        const revData = await revRes.json()
        latitude = lat
        longitude = lon
        name = revData.results?.[0]?.name ?? "Current Location"
        country = revData.results?.[0]?.country ?? ""
      } else {
        // Search city by name
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        )
        const geoData = await geoRes.json()
        if (!geoData.results || geoData.results.length === 0) {
          alert("City not found!")
          setLoading(false)
          return
        }
        latitude = geoData.results[0].latitude
        longitude = geoData.results[0].longitude
        name = geoData.results[0].name
        country = geoData.results[0].country
      }

      // Fetch current weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m`
      )
      const weatherData = await weatherRes.json()
      const current = weatherData.current_weather

      // Get humidity from hourly data if available
      let humidity = weatherData?.hourly?.relative_humidity_2m?.[0] ?? null
      try {
        const idx = weatherData.hourly.time.indexOf(current.time)
        if (idx > -1) humidity = weatherData.hourly.relative_humidity_2m[idx]
      } catch {}

      // Update state
      setWeather({
        name: `${name}, ${country}`,
        temperature: current.temperature,
        wind: current.windspeed,
        code: Number(current.weathercode),
        humidity,
        summary: weatherDescriptions[current.weathercode] ?? "Weather data"
      })
    } catch (err) {
      console.error(err)
      alert("Failed to fetch weather!")
    } finally {
      setLoading(false)
    }
  }

  // ----------------------------
  // INITIAL FETCH ON COMPONENT MOUNT default city (India)
  // ----------------------------
  useEffect(() => {
    fetchWeather()
  }, [])

  // ----------------------------
  // ROTATE WEATHER MESSAGES EVERY 5 SECONDS
  // ----------------------------
  useEffect(() => {
    if (!weather) return
    const interval = setInterval(() => {
      setMessageIndex((prev) => prev + 1)
    }, 5000)
    return () => clearInterval(interval)
  }, [weather])

  // ----------------------------
  // HANDLE ENTER KEY IN SEARCH INPUT
  // ----------------------------
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') fetchWeather()
  }

  // ----------------------------
  // JSX RENDER
  // ----------------------------
  return (
    <div className='weather'>
      <h1>Weather Now</h1><br/>
      <p className="subtitle">Outdoor Enthusiast</p>

      {/* Search Bar */}
      <div className='search-bar'>
        <input
          type='text'
          placeholder='Search city by name...'
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <img src={search_icon} alt="search" onClick={() => fetchWeather()} />
      </div>

      {/* Loading Spinner */}
      {loading && <div className="spinner"></div>}

      {/* Weather Data */}
      {weather && !loading && (
        <>
          <img
            src={getWeatherIcon(weather.code)}
            className='weather-icon'
            alt="weather-icon"
          />
          <p className='temperature'>{weather.temperature}°C</p>
          <p className='location'>{weather.name}</p>
          <p className='summary'>{weather.summary}</p>

          {/* Rotating weather message */}
          <p className="dynamic-message">
            {
              weatherMessages[getMessageCategory(weather.code)][
                messageIndex % weatherMessages[getMessageCategory(weather.code)].length
              ]
            }
          </p>

          {/* Extra Weather Data: Humidity & Wind */}
          <div className='weather-data'>
            <div className='col'>
              <img src={humidity_icon} alt="humidity" />
              <div>
                <p>{weather.humidity ?? '--'} %</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className='col'>
              <img src={wind_icon} alt="wind" />
              <div>
                <p>{weather.wind} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Weather
