import { useCallback, useState } from 'react';
import ErrorBox from './ErrorBox.jsx';
import Loader from './Loader.jsx';
import PickCity from './PickCity.jsx';
import WeatherSummary from './WeatherSummary.jsx';
import { fetchCurrentWeather } from '../services/weatherApi.js';

const WeatherBox = () => {
  const [weather, setWeather] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  const handleCityChange = useCallback(async (city) => {
    const cleanCity = city.trim();

    if (!cleanCity) {
      setWeather(null);
      setError('Type a city name first.');
      return;
    }

    setPending(true);
    setWeather(null);
    setError(false);

    try {
      const nextWeather = await fetchCurrentWeather(cleanCity);
      setWeather(nextWeather);
    } catch (err) {
      setError(err.message || 'Could not load weather data.');
    } finally {
      setPending(false);
    }
  }, []);

  return (
    <div className="weather-box">
      <PickCity action={handleCityChange} disabled={pending} />
      {pending && <Loader />}
      {error && !pending && <ErrorBox message={error} />}
      {weather && !pending && !error && <WeatherSummary {...weather} />}
    </div>
  );
};

export default WeatherBox;
