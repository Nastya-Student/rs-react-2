import { useEffect } from 'react';
import type { SavedLocation } from '../types';
import { fetchForecast } from '../api/forecast';
import { convertTemperatureUnit } from '../utils/convertTemperatureUnit';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';

export type LocationItemProps = {
  location: SavedLocation;
  dispatch: React.Dispatch<SavedLocationsAction>;
};

export function LocationItem(props: LocationItemProps) {
  useEffect(() => {
    if (props.location.status !== 'loading') {
      return;
    }

    let ignore = false;
    const controller = new AbortController();
    fetchForecast(
      {
        latitude: props.location.latitude,
        longitude: props.location.longitude,
        forecast_days: 1,
        temperature_unit: convertTemperatureUnit(props.location.units),
      },
      controller.signal,
    )
      .then((weather) => {
        props.dispatch({
          type: 'fetchSucceeded',
          weather: weather,
          id: props.location.id,
        });
      })
      .catch((err) => {
        if (ignore || err.name === 'AbortError') return;
        props.dispatch({
          type: 'fetchFailed',
          id: props.location.id,
          errorMessage: err.message,
        });
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [props]);

  if (props.location.error) {
    return <div>{props.location.error}</div>;
  }

  if (props.location.status === 'loading') {
    return <div>Loading...</div>;
  }

  return <LocationItemJSX location={props.location}></LocationItemJSX>;
}

function LocationItemJSX(props: { location: SavedLocation }) {
  return (
    <div className="items-data">
      <div>{props.location.name}</div>
      <div>latitude: {props.location.latitude}</div>
      <div>longitude: {props.location.longitude}</div>
      <div>temp unit: {props.location.units}</div>
      <div>weather temp: {props.location.weather?.tempC}</div>
      <div>weather code: {props.location.weather?.code}</div>
      <div>weather fetched: {props.location.weather?.fetchedAt}</div>
    </div>
  );
}
