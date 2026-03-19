"use client";

import { useState } from "react";
import { WeatherResponse } from "../types/weather";
import WeatherResultServer from "./WeatherResultServer";



export default function WeatherForm() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<WeatherResponse | null>(null);

    async function fetchWeather() {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

        const data: WeatherResponse = await response.json();
        setWeather(data);

    }

    return (
        <div className="flex flex-col gap-6">
            {/* Form - narrow and centered */}
            <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow border border-gray-200">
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
            </div>

            {/* Results - wider for forecast */}
            {weather && (
                <div className="w-full max-w-5xl mx-auto">
                    <WeatherResultServer
                        city={weather.city}
                        temperature={weather.temperature}
                        windSpeed={weather.windSpeed}
                        weatherCode={weather.weatherCode}
                        daily={weather.daily}
                    />
                </div>
            )}
        </div>


    );
}
