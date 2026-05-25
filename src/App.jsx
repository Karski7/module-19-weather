import WeatherBox from './components/WeatherBox.jsx';

const App = () => (
  <main className="app-shell">
    <section className="weather-panel" aria-labelledby="weather-heading">
      <div className="panel-copy">
        <p className="eyebrow">Kodilla module 19</p>
        <h1 id="weather-heading">Weather API</h1>
      </div>
      <WeatherBox />
    </section>
  </main>
);

export default App;
