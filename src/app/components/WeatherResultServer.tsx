import WeatherResultClient from "./WeatherResultClient";
import { WeatherResponse } from "../types/weather";


export default function WeatherResultServer({
    city,
    temperature,
    windSpeed,
    weatherCode,
    daily,}: WeatherResponse )
     {
    return <WeatherResultClient {...{ city, temperature, windSpeed, weatherCode, daily }} />;
}