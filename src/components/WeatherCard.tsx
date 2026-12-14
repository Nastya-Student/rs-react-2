import type { ForecastResponse } from '../api/forecast';
import type { Status } from '../types';

export type WeatherCardProps = {
  status: Status | undefined;
  error: string | null | undefined;
  result: ForecastResponse | undefined;
};

export function WeatherCard(props: WeatherCardProps) {
  if (props.error) {
    return (
      <div className="block">
        <h2>Weather Card</h2>
        <div>{props.error}</div>
      </div>
    );
  }
  if (props.status === 'loading') {
    return (
      <div className="block">
        <h2>Weather Card</h2>
        <div>Loading...</div>
      </div>
    );
  }
  if (!props.result) {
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
      <div>{props.result.tempC}</div>
    </div>
  );
}
