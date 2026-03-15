"use client";

import { useState } from "react";
import WeatherResult from "./WeatherResult";

type WeatherResponse = {
    city: string;
    temperature: number;
    windSpeed: number;
    weatherCode: number;
};

export default function WeatherForm() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<WeatherResponse | null>(null);

    async function fetchWeather(){
        const response = await fetch(`http://localhost:5278/weather?city=${encodeURIComponent(city)}`);
    
        const data : WeatherResponse = await response.json();
        setWeather(data);

    }

    return(
        <div className="w-full max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow border border-gray-200">
            <input placeholder="São Paulo, Curitiba or Rio de Janeiro"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-3 border rounded mb-4 text-gray-900"
            />

        <button
            onClick={fetchWeather}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded transition">
                Get Weather
            </button>

            {weather && (
                <WeatherResult 
                city={weather.city}
                temperature={weather.temperature}
                windSpeed={weather.windSpeed}
                weatherCode={weather.weatherCode}
                />
            )}

        </div>

    );
}
