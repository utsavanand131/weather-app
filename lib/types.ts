
export interface WeatherData {
  name: string;
  sys: { country: string };
  weather: {
    description: string;
    icon: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
}

export interface ForecastDay {
  dt: number;
  dt_txt: string;
  main: { temp: number };
  weather: { main: string; icon: string }[];
}

export interface ForecastData {
  list: ForecastDay[];
}

export interface WeatherResponse {
  current: WeatherData;
  forecast: ForecastData;
}