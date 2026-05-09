import axios from "axios";
import { Location, WeatherData } from "@/types/weather";

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const AQI_API_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export async function searchLocations(query: string): Promise<Location[]> {
  if (!query || query.length < 2) return [];
  
  try {
    const response = await axios.get(GEOCODING_API_URL, {
      params: {
        name: query,
        count: 5,
        language: "en",
        format: "json",
      },
    });

    if (!response.data.results) return [];

    return response.data.results.map((result: any) => ({
      name: result.name,
      lat: result.latitude,
      lon: result.longitude,
      country: result.country,
      state: result.admin1,
    }));
  } catch (error) {
    console.error("Error fetching locations:", error);
    return [];
  }
}

// Map WMO weather codes to condition strings and icon names
function mapWeatherCode(code: number): { condition: string; icon: string } {
  const codes: Record<number, { condition: string; icon: string }> = {
    0: { condition: "Clear sky", icon: "sun" },
    1: { condition: "Mainly clear", icon: "cloud-sun" },
    2: { condition: "Partly cloudy", icon: "cloud" },
    3: { condition: "Overcast", icon: "clouds" },
    45: { condition: "Fog", icon: "fog" },
    48: { condition: "Depositing rime fog", icon: "fog" },
    51: { condition: "Light drizzle", icon: "cloud-drizzle" },
    53: { condition: "Moderate drizzle", icon: "cloud-drizzle" },
    55: { condition: "Dense drizzle", icon: "cloud-drizzle" },
    56: { condition: "Light freezing drizzle", icon: "cloud-drizzle" },
    57: { condition: "Dense freezing drizzle", icon: "cloud-drizzle" },
    61: { condition: "Light rain", icon: "cloud-rain" },
    63: { condition: "Moderate rain", icon: "cloud-rain" },
    65: { condition: "Heavy rain", icon: "cloud-rain" },
    66: { condition: "Light freezing rain", icon: "cloud-rain" },
    67: { condition: "Heavy freezing rain", icon: "cloud-rain" },
    71: { condition: "Light snow", icon: "cloud-snow" },
    73: { condition: "Moderate snow", icon: "cloud-snow" },
    75: { condition: "Heavy snow", icon: "cloud-snow" },
    77: { condition: "Snow grains", icon: "cloud-snow" },
    80: { condition: "Light rain showers", icon: "cloud-rain" },
    81: { condition: "Moderate rain showers", icon: "cloud-rain" },
    82: { condition: "Violent rain showers", icon: "cloud-lightning" },
    85: { condition: "Light snow showers", icon: "cloud-snow" },
    86: { condition: "Heavy snow showers", icon: "cloud-snow" },
    95: { condition: "Thunderstorm", icon: "cloud-lightning" },
    96: { condition: "Thunderstorm with light hail", icon: "cloud-lightning" },
    99: { condition: "Thunderstorm with heavy hail", icon: "cloud-lightning" },
  };

  return codes[code] || { condition: "Unknown", icon: "cloud" };
}

export async function getWeatherData(lat: number, lon: number): Promise<Partial<WeatherData>> {
  try {
    const [weatherRes, aqiRes] = await Promise.all([
      axios.get(WEATHER_API_URL, {
        params: {
          latitude: lat,
          longitude: lon,
          current: ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day", "precipitation", "rain", "showers", "snowfall", "weather_code", "cloud_cover", "pressure_msl", "surface_pressure", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m"],
          hourly: ["temperature_2m", "relative_humidity_2m", "precipitation_probability", "weather_code", "wind_speed_10m", "is_day"],
          daily: ["weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset", "uv_index_max", "precipitation_probability_max"],
          timezone: "auto",
        },
      }),
      axios.get(AQI_API_URL, {
        params: {
          latitude: lat,
          longitude: lon,
          current: ["european_aqi", "pm10", "pm2_5", "carbon_monoxide", "nitrogen_dioxide", "ozone"],
          timezone: "auto",
        },
      }).catch(e => {
        console.error("AQI API failed", e);
        return { data: { current: {} } };
      })
    ]);

    const wd = weatherRes.data;
    const ad = aqiRes.data;

    const currentCodeMap = mapWeatherCode(wd.current.weather_code);

    return {
      current: {
        temperature: wd.current.temperature_2m,
        feelsLike: wd.current.apparent_temperature,
        humidity: wd.current.relative_humidity_2m,
        windSpeed: wd.current.wind_speed_10m,
        windDirection: wd.current.wind_direction_10m,
        uvIndex: wd.daily?.uv_index_max?.[0] || 0,
        visibility: 10000, // Open-Meteo doesn't provide visibility in current easily, using placeholder
        pressure: wd.current.surface_pressure,
        condition: currentCodeMap.condition,
        icon: currentCodeMap.icon,
        isDay: wd.current.is_day === 1,
        time: wd.current.time,
      },
      hourly: {
        time: wd.hourly.time.slice(0, 24),
        temperature: wd.hourly.temperature_2m.slice(0, 24),
        precipitationProbability: wd.hourly.precipitation_probability.slice(0, 24),
        condition: wd.hourly.weather_code.slice(0, 24).map((c: number) => mapWeatherCode(c).condition),
        isDay: wd.hourly.is_day.slice(0, 24).map((d: number) => d === 1),
      },
      daily: {
        time: wd.daily.time,
        temperatureMax: wd.daily.temperature_2m_max,
        temperatureMin: wd.daily.temperature_2m_min,
        sunrise: wd.daily.sunrise,
        sunset: wd.daily.sunset,
        uvIndexMax: wd.daily.uv_index_max,
        condition: wd.daily.weather_code.map((c: number) => mapWeatherCode(c).condition),
      },
      airQuality: {
        aqi: ad.current?.european_aqi || 0,
        pm10: ad.current?.pm10 || 0,
        pm25: ad.current?.pm2_5 || 0,
        carbonMonoxide: ad.current?.carbon_monoxide || 0,
        nitrogenDioxide: ad.current?.nitrogen_dioxide || 0,
        ozone: ad.current?.ozone || 0,
      }
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}
