import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import type { Units } from './types';

export const handleSubmit = (query: string, unit: Units): void => {
  console.log('city: ', query, 'unit: ', unit);
};

export function App() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSubmit} />
      <div id="result-block">
        <WeatherCard />
        <SavedLocations />
      </div>
    </main>
  );
}
