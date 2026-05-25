const OPENWEATHER_ENDPOINT = 'https://api.openweathermap.org/data/2.5/weather';
const OPEN_METEO_GEOCODE = 'https://geocoding-api.open-meteo.com/v1/search';
const OPEN_METEO_FORECAST = 'https://api.open-meteo.com/v1/forecast';

const WEATHER_CODE_MAP = {
  0: ['01d', 'Clear'],
  1: ['02d', 'Mainly clear'],
  2: ['03d', 'Partly cloudy'],
  3: ['04d', 'Overcast'],
  45: ['50d', 'Fog'],
  48: ['50d', 'Fog'],
  51: ['09d', 'Drizzle'],
  53: ['09d', 'Drizzle'],
  55: ['09d', 'Drizzle'],
  61: ['10d', 'Rain'],
  63: ['10d', 'Rain'],
  65: ['10d', 'Heavy rain'],
  71: ['13d', 'Snow'],
  73: ['13d', 'Snow'],
  75: ['13d', 'Heavy snow'],
  80: ['09d', 'Rain showers'],
  81: ['09d', 'Rain showers'],
  82: ['09d', 'Heavy rain showers'],
  95: ['11d', 'Thunderstorm'],
};

const parseOpenWeather = (data) => ({
  city: data.name,
  temperature: data.main.temp,
  icon: data.weather[0].icon,
  description: data.weather[0].main,
  source: 'OpenWeatherMap',
});

const fetchOpenWeather = async (city, apiKey) => {
  const params = new URLSearchParams({
    q: city,
    appid: apiKey,
    units: 'metric',
  });
  const response = await fetch(`${OPENWEATHER_ENDPOINT}?${params}`);

  if (!response.ok) throw new Error('City not found.');

  return parseOpenWeather(await response.json());
};

const fetchOpenMeteo = async (city) => {
  const geoParams = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });
  const geoResponse = await fetch(`${OPEN_METEO_GEOCODE}?${geoParams}`);

  if (!geoResponse.ok) throw new Error('City not found.');

  const geoData = await geoResponse.json();
  const place = geoData.results?.[0];

  if (!place) throw new Error('City not found.');

  const weatherParams = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: 'temperature_2m,weather_code',
  });
  const weatherResponse = await fetch(`${OPEN_METEO_FORECAST}?${weatherParams}`);

  if (!weatherResponse.ok) throw new Error('Weather service is unavailable.');

  const weatherData = await weatherResponse.json();
  const [icon, description] =
    WEATHER_CODE_MAP[weatherData.current.weather_code] || ['03d', 'Clouds'];

  return {
    city: `${place.name}${place.country ? `, ${place.country}` : ''}`,
    temperature: weatherData.current.temperature_2m,
    icon,
    description,
    source: 'Open-Meteo fallback',
  };
};

export const fetchCurrentWeather = (city) => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  return apiKey ? fetchOpenWeather(city, apiKey) : fetchOpenMeteo(city);
};
