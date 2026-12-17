import { useState, type SubmitEvent } from 'react';
import { RadioButton } from './RadioButton';
import type { Units } from '../types';

export type SearchBarProps = {
  onSearch: (query: string, unit: Units) => void;
};

export function SearchBar(props: SearchBarProps) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    props.onSearch(city, unit);
  };

  return (
    <div className="block">
      <h2>Search Bar</h2>
      <form id="search-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <label htmlFor="city-input">city</label>
          <input
            type="text"
            name="city"
            value={city}
            placeholder="type a city"
            id="city-input"
            onChange={(e) => setCity(e.target.value)}
          ></input>
        </div>
        <RadioButton onUnitChange={setUnit} value="metric" unit={unit} />
        <RadioButton onUnitChange={setUnit} value="imperial" unit={unit} />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
