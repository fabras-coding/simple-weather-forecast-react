"use client";
import{ motion } from "framer-motion";
import { WeatherResponse } from "../types/weather";
import { getWeatherIcon } from "@/utils/weatherIcons";


export default function WeatherResultClient(
    { city, weatherCode, temperature, windSpeed, daily }: WeatherResponse
) {
    return(
         <motion.div
                    key={city}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 p-6 rounded-xl shadow bg-white border border-gray-200 text-gray-900">
        
                    {/* Current Weather Section */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="text-6xl mb-4 text-center">{getWeatherIcon(weatherCode)}</div>
                        <h2 className="text-2xl font-semibold text-center mb-4">{city}</h2>
                        {temperature && (
                            <div className="space-y-2 text-lg text-center">
                                <p>
                                    <strong>Temperature:</strong> {temperature}°C
                                </p>
                                <p>
                                    <strong>Wind Speed:</strong> {windSpeed} km/h
                                </p>
                            </div>
                        )}
                        {!temperature && (
                            <div className="mt-4 p-4 rounded-lg bg-gray-100 border border-gray-300 text-center">
                                <p className="font-semibold text-gray-700 mb-3">City not found. Available cities:</p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    {[
                                        "São Paulo", "Rio de Janeiro", "Curitiba",
                                        "New York", "Los Angeles", "San Francisco",
                                        "Miami", "Toronto", "Vancouver",
                                        "Mexico City", "London", "Paris",
                                        "Berlin", "Amsterdam", "Barcelona",
                                        "Rome", "Venice", "Istanbul",
                                        "Moscow", "Dubai", "Tokyo",
                                        "Hong Kong", "Singapore", "Bangkok",
                                        "Sydney",
                                    ].map((c) => (
                                        <span key={c} className="px-2 py-1 bg-white rounded border border-gray-200 text-sm text-gray-600">
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
        
        
        
                    </div>
        
                    {/* 7-Day Forecast Section */}
                    {daily && daily.length > 0 && (
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-4">7-Day Forecast</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
                                {daily.map((day, index) => (
                                    <motion.div
                                        key={day.date}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 text-center hover:shadow-md transition-shadow"
                                    >
                                        <p className="text-sm font-medium text-gray-700 mb-2">
                                            {new Date(day.date).toLocaleDateString("en-US", {
                                                weekday: "short",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </p>
                                        <div className="text-4xl mb-3">{getWeatherIcon(day.weatherCode)}</div>
                                        <div className="flex justify-center gap-3 text-sm">
                                            <span className="text-blue-600 font-semibold">
                                                {day.maxTemperature}°
                                            </span>
                                            <span className="text-blue-400">{day.minTemperature}°</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
    )
}