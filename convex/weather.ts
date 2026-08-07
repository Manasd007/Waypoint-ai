import { action } from "./_generated/server";
import { CurrentWeatherResponse } from '../lib/types/WeatherResponse';
import { ConvexError, v } from "convex/values";
import { generateJsonFromPrompt } from "../lib/openai";

function formatMonth(ms?: number) {
    if (typeof ms !== "number") return undefined;
    return new Date(ms).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function buildPeriodDescription(fromDate?: number, toDate?: number) {
    const from = formatMonth(fromDate);
    const to = formatMonth(toDate);
    if (from && to) {
        return from === to ? `around ${from}` : `between ${from} and ${to}`;
    }
    if (from) return `around ${from}`;
    return "at the current time of year";
}

function buildFallback(cityName: string): CurrentWeatherResponse {
    return {
        coord: { lat: 0, lon: 0 },
        weather: [{
            id: 800,
            main: "Clear",
            description: "Weather information temporarily unavailable",
            icon: "01d"
        }],
        base: "stations",
        main: {
            temp: 22,
            feels_like: 22,
            temp_min: 20,
            temp_max: 24,
            pressure: 1013,
            humidity: 50,
            sea_level: 1013,
            grnd_level: 1013
        },
        visibility: 10000,
        wind: { speed: 0, deg: 0 },
        clouds: { all: 0 },
        dt: Math.floor(Date.now() / 1000),
        sys: {
            country: "US",
            sunrise: Math.floor(Date.now() / 1000),
            sunset: Math.floor(Date.now() / 1000)
        },
        timezone: 0,
        id: Math.floor(Math.random() * 1000000),
        name: cityName,
        cod: 200
    };
}

export const getCurrentWeather = action({
    args: {
        placeName: v.string(),
        fromDate: v.optional(v.number()),
        toDate: v.optional(v.number()),
    },
    async handler(ctx, { placeName, fromDate, toDate }) {
        if (!placeName) return;

        const cityName = placeName?.split(/[,-]/)[0].trim();
        if (!cityName || cityName.length <= 0)
            throw new ConvexError("Not able to construct cityname for weather, name:" + cityName);

        const period = buildPeriodDescription(fromDate, toDate);

        try {
            const prompt = `Provide the typical average weather for ${cityName} ${period}, based on well-established historical climate norms for that location and time of year.

Rules:
- Base every value on typical climatological averages for ${cityName} during this period. Do not invent live or real-time readings.
- If you are not confident about ${cityName}, use the closest well-known nearby location's climate and keep values conservative.
- Numbers only, no ranges, no units inside the values.

Return ONLY JSON in this exact shape:
{
  "temperature": "typical average temperature in Celsius",
  "description": "short typical weather description for the period",
  "humidity": "typical humidity percentage",
  "wind_speed": "typical wind speed in m/s",
  "wind_direction": "typical wind direction in degrees",
  "visibility": "typical visibility in meters",
  "feels_like": "typical feels-like temperature in Celsius"
}`;

            const generatedText = await generateJsonFromPrompt(
                prompt,
                "You are a climate reference assistant. You report typical historical weather averages, never live readings, and always respond with valid JSON only."
            );

            const weatherData = JSON.parse(generatedText);

            const baseTemp = parseFloat(weatherData.temperature);
            const temp = Number.isFinite(baseTemp) ? baseTemp : 20;

            const transformedData: CurrentWeatherResponse = {
                coord: { lat: 0, lon: 0 },
                weather: [{
                    id: 800,
                    main: "Clear",
                    description: weatherData.description || "Typical seasonal weather",
                    icon: "01d"
                }],
                base: "stations",
                main: {
                    temp,
                    feels_like: parseFloat(weatherData.feels_like) || temp,
                    temp_min: temp - 2,
                    temp_max: temp + 2,
                    pressure: 1013,
                    humidity: parseFloat(weatherData.humidity) || 50,
                    sea_level: 1013,
                    grnd_level: 1013
                },
                visibility: parseFloat(weatherData.visibility) || 10000,
                wind: {
                    speed: parseFloat(weatherData.wind_speed) || 0,
                    deg: parseFloat(weatherData.wind_direction) || 0
                },
                clouds: { all: 0 },
                dt: Math.floor(Date.now() / 1000),
                sys: {
                    country: "US",
                    sunrise: Math.floor(Date.now() / 1000),
                    sunset: Math.floor(Date.now() / 1000)
                },
                timezone: 0,
                id: Math.floor(Math.random() * 1000000),
                name: cityName,
                cod: 200
            };

            return transformedData;
        } catch (error) {
            console.error("Error getting weather from OpenAI:", error);
            return buildFallback(cityName);
        }
    },
});
