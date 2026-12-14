export const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
export type ForecastResponse = {
  tempC: number;
  code: number;
  fetchedAt: number;
};

export type ForecastParams = {
  latitude: number;
  longitude: number;
  forecast_days: number;
  temperature_unit: 'fahrenheit' | 'celsius';
};

export const fetchForecast = async (
  params: ForecastParams,
  signal: AbortSignal,
): Promise<ForecastResponse> => {
  let response;
  response = await fetch(
    `${FORECAST_URL}?latitude=${params.latitude}&longitude=${params.longitude}&current=temperature_2m,weather_code&forecast_days=1&temperature_unit=${params.temperature_unit}`,
    {
      signal,
    },
  );
  if (!response.ok) {
    throw new Error('http error');
  }
  return createForecastResponse(await response.json());
};

const createForecastResponse = (obj: unknown): ForecastResponse => {
  if (typeof obj !== 'object') {
    throw new TypeError();
  }
  if (obj === null) {
    throw new Error();
  }
  const response = obj as Record<string, unknown>;

  const result: ForecastResponse = {
    tempC: 0,
    code: 0,
    fetchedAt: Date.now(),
  };

  if (typeof response.current !== 'object' || response.current === null) {
    throw new TypeError('Data not found');
  }
  const current = response.current as Record<string, unknown>;

  if (typeof current.temperature_2m === 'number' && typeof current.weather_code === 'number') {
    result.code = current.weather_code;
    result.tempC = current.temperature_2m;
  } else {
    throw new TypeError('City not found');
  }

  return result;
};
