import type { Units } from '../types';

export const convertTemperatureUnit = (unit: Units): 'fahrenheit' | 'celsius' => {
  return unit === 'metric' ? 'celsius' : 'fahrenheit';
};
