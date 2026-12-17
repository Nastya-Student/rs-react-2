import type { SavedLocation } from '../types';

export type WeatherCardProps = {
  location: SavedLocation;
  onAdd: (location: SavedLocation) => void;
};

export function WeatherCard(props: WeatherCardProps) {
  if (props.location.error) {
    return (
      <div className="block">
        <h2>Weather Card</h2>
        <div>{props.location.error}</div>
      </div>
    );
  }
  if (props.location.status === 'loading') {
    return (
      <div className="block">
        <h2>Weather Card</h2>
        <div>Loading...</div>
      </div>
    );
  }
  if (!props.location.weather) {
    return (
      <div className="block">
        <h2>Weather Card</h2>
        <div>Type a city</div>
      </div>
    );
  }
  return (
    <div className="block">
      <h2>Weather Card</h2>
      <div>{props.location.weather.tempC}</div>
      <button
        onClick={() => {
          props.onAdd(props.location);
        }}
      >
        Add
      </button>
    </div>
  );
}
