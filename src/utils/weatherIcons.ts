export function getWeatherIcon(code: number) {
  if (code === 0) return "☀️"; // Clear sky
  if (code === 1 || code === 2) return "🌤️"; // Mostly clear
  if (code === 3) return "☁️"; // Cloudy
  if (code >= 45 && code <= 48) return "🌫️"; // Fog
  if (code >= 51 && code <= 67) return "🌧️"; // Drizzle
  if (code >= 71 && code <= 77) return "❄️"; // Snow
  if (code >= 80 && code <= 82) return "🌦️"; // Rain showers
  if (code >= 95) return "⛈️"; // Thunderstorm

  return "🌡️"; // fallback
}
