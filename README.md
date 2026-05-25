# Module 19 Weather

Kodilla module 19 API task. The app keeps the city picker in local state, passes the selected city up to `WeatherBox`, fetches current weather, and conditionally renders loader, errors, and the weather summary.

If `VITE_OPENWEATHER_API_KEY` is set, the app uses OpenWeatherMap. Without a key it falls back to Open-Meteo so the project works immediately after cloning.

## Scripts

- `npm install`
- `npm start`
- `npm test`
- `npm run build`
