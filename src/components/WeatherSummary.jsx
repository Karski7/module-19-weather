const WeatherSummary = ({ city, temperature, icon, description, source }) => (
  <article className="weather-summary" aria-live="polite">
    <img
      className="weather-icon"
      src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
      alt={description}
    />
    <div>
      <p className="source-label">{source}</p>
      <h2>{city}</h2>
      <p className="temperature">{Math.round(temperature)}°C</p>
      <p className="description">{description}</p>
    </div>
  </article>
);

export default WeatherSummary;
