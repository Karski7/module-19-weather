import { memo, useState } from 'react';

const PickCity = ({ action, disabled }) => {
  const [city, setCity] = useState('Warsaw');

  const handleSubmit = (event) => {
    event.preventDefault();
    action(city);
  };

  return (
    <form className="city-form" onSubmit={handleSubmit}>
      <label htmlFor="city">City</label>
      <div className="form-row">
        <input
          id="city"
          value={city}
          disabled={disabled}
          onChange={(event) => setCity(event.target.value)}
          placeholder="London"
        />
        <button type="submit" disabled={disabled}>
          Search
        </button>
      </div>
    </form>
  );
};

export default memo(PickCity);
