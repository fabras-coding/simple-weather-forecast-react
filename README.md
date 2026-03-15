# Weather Frontend

A simple weather application built with Next.js, React, and Tailwind CSS.

The app lets users enter a city name, requests weather data from a backend API, and displays temperature, wind speed, and an icon based on weather code.

## Features

- Search weather by city name
- Display current temperature (Celsius)
- Display wind speed (km/h)
- Show weather icon based on weather code mapping
- Smooth result animation with Framer Motion

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Biome (lint/format)
- Framer Motion

## Project Structure

```text
src/
	app/
		page.tsx
		components/
			WeatherForm.tsx
			WeatherResult.tsx
	utils/
		weatherIcons.ts
```

## Prerequisites

- Node.js 20+
- npm
- A running weather backend API at:

```text
http://localhost:5278/weather?city=<city-name>
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

4. Type a city name and click "Get Weather".

## Expected API Response

The frontend expects JSON in the following format:

```json
{
	"city": "Sao Paulo",
	"temperature": 23.4,
	"windSpeed": 15.2,
	"weatherCode": 3
}
```

## Available Scripts

- `npm run dev` - run Next.js in development mode
- `npm run build` - create a production build
- `npm run start` - start the production server
- `npm run lint` - run Biome checks
- `npm run format` - format code with Biome

## Notes

- The API URL is currently hardcoded in the frontend to `http://localhost:5278`.
- If your backend runs on a different host/port, update the fetch URL in `src/app/components/WeatherForm.tsx`.
