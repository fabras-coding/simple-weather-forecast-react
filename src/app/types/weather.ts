export type DailyWeather = {
  date: string;
  minTemperature: number;
  maxTemperature: number;
  weatherCode: number;
};

export type WeatherResponse = {
  city: string;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  daily: DailyWeather[];
};