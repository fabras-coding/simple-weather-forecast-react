"use client";

import {motion } from "framer-motion";
import { getWeatherIcon } from "@/utils/weatherIcons";

type WeatherResultProps = {
    city: string;
    temperature: number;
    windSpeed: number;
    weatherCode: number;
};

export default function WeatherResult({

    city,
    temperature,
    windSpeed,
    weatherCode,
    }: WeatherResultProps) {
        return (
        <motion.div 
            key={city}
            initial= {{ opacity: 0, y:20 }}
            animate= {{ opacity: 1, y:0 }}
            transition={{ duration: 0.4 }}
             className="mt-6 p-6 rounded-xl shadow bg-white border border-gray-200 text-gray-900">

            <div className="text-6xl mb-4 text-center">
                {getWeatherIcon(weatherCode)}
            </div> 

            <h2 className="text-2xl font-semibold text-center mb-4">{city}</h2>

             <div className="space-y-2 text-lg">
                <p><strong>Temperature:</strong> {temperature}°C</p>
                <p><strong>Wind Speed:</strong> {windSpeed} km/h</p>
            </div>
        </motion.div>

        );
    }



