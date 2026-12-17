import { useEffect, useReducer, useState } from 'react';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import type { SavedLocation, Units } from './types';
import { fetchForecast, type ForecastParams, type ForecastResponse } from './api/forecast';
import { fetchGeocodeCity, type GeocodeCityResponse } from './api/geocode';
import { convertTemperatureUnit } from './utils/convertTemperatureUnit';
import {
  savedLocationsReducer,
  type SavedLocationsAction,
  type SavedLocationsState,
} from './utils/savedLocationsReducer';

type Search = {
  name: string;
  units: Units;
} | null;

const initialLocation: SavedLocation = {
  id: '',
  name: '',
  latitude: 0,
  longitude: 0,
  units: 'metric',
  status: 'idle',
};

export function App() {
  const [search, setSearch] = useState<Search>();
  const [location, setLocation] = useState<SavedLocation>(initialLocation);
  const [state, dispatch] = useReducer(savedLocationsReducer, {
    locationsList: [],
  });
  const handleSubmit = (query: string, unit: Units): void => {
    setSearch({ name: query, units: unit });
    setLocation({ ...location, status: 'loading' });
  };
  const handleAdd = (handledLocation: SavedLocation) =>
    dispatch({ type: 'added', location: handledLocation });
  const handleUpdate = (id: string) => dispatch({ type: 'fetchStarted', id: id });
  const handleRemove = (id: string) => dispatch({ type: 'removed', id: id });
  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    if (!search) return;
    fetchGeocodeCity(search.name, controller.signal)
      .then((geoResponse) =>
        fetchForecast(createForecastRequest(geoResponse, search.units), controller.signal).then(
          (weatherResponse) => {
            if (!ignore) {
              setLocation(createSavedLocation(geoResponse, weatherResponse, search.units));
            }
          },
        ),
      )
      .catch((err) => {
        if (ignore || err.name === 'AbortError') return;
        setLocation((prev) => ({
          ...prev,
          error: err.message,
          status: 'error',
        }));
      });
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [search]);
  return (
    <AppJSX
      handleSubmit={handleSubmit}
      handleAdd={handleAdd}
      handleUpdate={handleUpdate}
      handleRemove={handleRemove}
      dispatch={dispatch}
      state={state}
      location={location}
    ></AppJSX>
  );
}

function AppJSX(props: {
  handleSubmit: (query: string, unit: Units) => void;
  handleAdd: (location: SavedLocation) => void;
  handleUpdate: (id: string) => void;
  handleRemove: (id: string) => void;
  dispatch: React.Dispatch<SavedLocationsAction>;
  state: SavedLocationsState;
  location: SavedLocation;
}) {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={props.handleSubmit} />
      <div id="result-block">
        <WeatherCard location={props.location} onAdd={props.handleAdd} />
        <SavedLocations
          savedLocationsList={props.state.locationsList}
          onRefresh={props.handleUpdate}
          onRemove={props.handleRemove}
          dispatch={props.dispatch}
        />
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

const createSavedLocation = (
  geo: GeocodeCityResponse,
  weather: ForecastResponse,
  unit: Units,
): SavedLocation => {
  return {
    id: String(geo.id),
    name: geo.name,
    latitude: geo.latitude,
    longitude: geo.longitude,
    units: unit,
    weather: {
      tempC: weather.tempC,
      code: weather.code,
      fetchedAt: weather.fetchedAt,
    },
    status: 'success',
    error: undefined,
  };
};
