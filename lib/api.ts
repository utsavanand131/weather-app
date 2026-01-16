
import { WeatherResponse } from "./types";

const API_KEY = "sk-live-E56FekT7S1tqZAZuHPcB0r1Xgo9dwLCBVGsYElgF";
const BASE_URL = "https://weather.indianapi.in";

export async function getWeatherData(city: string): Promise<WeatherResponse> {
  const options = {
    method: "GET",
    headers: {
      "x-api-key": API_KEY,
      "Content-Type": "application/json",
    },
  };

  try {
    
    const response = await fetch(`${BASE_URL}/india/weather?city=${encodeURIComponent(city)}`, options);
    const data = await response.json();

    if (!data.detail && response.ok && data.weather) {
       
       return mapToWeatherResponse(data, city);
    }

    
    console.warn("API failed, using Mock Data for UI display.");
    return getMockData(city);

  } catch (error) {
    console.error("Network Error, using Mock Data.");
    return getMockData(city);
  }
}


function getMockData(city: string): WeatherResponse {
  return {
    current: {
      name: city.charAt(0).toUpperCase() + city.slice(1),
      sys: { country: "IN" },
      weather: [{ description: "Haze", icon: "https://openweathermap.org/img/wn/50d@4x.png" }],
      main: { temp: 28.5, feels_like: 31, humidity: 62 },
      wind: { speed: 1.5 }
    },
    forecast: {
      list: [
        { dt: 1, dt_txt: "Tomorrow", main: { temp: 29 }, weather: [{ main: "Sunny", icon: "01d" }] },
        { dt: 2, dt_txt: "Next Day", main: { temp: 27 }, weather: [{ main: "Cloudy", icon: "03d" }] }
      ]
    }
  };
}

function mapToWeatherResponse(data: any, city: string): WeatherResponse {
  
  return { } as WeatherResponse;
}