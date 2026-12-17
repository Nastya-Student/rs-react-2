import { useEffect, useState } from 'react';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import type { Status, Units } from './types';
import { fetchForecast, type ForecastParams, type ForecastResponse } from './api/forecast';
import { fetchGeocodeCity, type GeocodeCityResponse } from './api/geocode';
import { convertTemperatureUnit } from './utils/convertTemperatureUnit';

type Search = {
  name: string;
  units: Units;
} | null;

export function App() {
  const [search, setSearch] = useState<Search>();
  const [status, setStatus] = useState<Status>();
  const [result, setResult] = useState<ForecastResponse>();
  const [error, setError] = useState<string | null>();
  const handleSubmit = (query: string, unit: Units): void => {
    setSearch({ name: query, units: unit });
    setError(null);
    setStatus('loading');
  };

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    if (!search) {
      return;
    }
    fetchGeocodeCity(search.name, controller.signal)
      .then((response) =>
        fetchForecast(createForecastRequest(response, search.units), controller.signal),
      )
      .then((response) => {
        if (!ignore) {
          setResult(response);
          setStatus('success');
        }
      })
      .catch((err) => {
        if (ignore || err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      });
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [search]);

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSubmit} />
      <div id="result-block">
        <WeatherCard status={status} error={error} result={result} />
        <SavedLocations />
      </div>
    </main>
  );
}

const createForecastRequest = (data: GeocodeCityResponse, unit: Units): ForecastParams => {
  return {
    latitude: data.latitude,
    longitude: data.longitude,
    forecast_days: 1,
    temperature_unit: convertTemperatureUnit(unit),
  };
};
