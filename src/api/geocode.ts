export type GeocodeCityResponse = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

export const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const fetchGeocodeCity = async (
  name: string,
  signal: AbortSignal,
): Promise<GeocodeCityResponse> => {
  let response;
  response = await fetch(`${GEOCODE_URL}?name=${encodeURIComponent(name)}&count=1`, {
    signal,
  });
  if (!response.ok) {
    throw new Error('http error');
  }
  return createGeocodeCityResponse(await response.json());
};

const createGeocodeCityResponse = (obj: unknown): GeocodeCityResponse => {
  if (typeof obj !== 'object') {
    throw new TypeError();
  }
  if (obj === null) {
    throw new Error();
  }
  const response = obj as Record<string, unknown>;
  if (!Array.isArray(response.results)) {
    throw new TypeError();
  }

  if (response.results.length === 0) {
    throw new Error('City not found');
  }

  const result: GeocodeCityResponse = {
    id: '',
    name: '',
    latitude: 0,
    longitude: 0,
  };

  if (
    typeof response.results[0].id === 'string' &&
    typeof response.results[0].name === 'string' &&
    typeof response.results[0].latitude === 'number' &&
    typeof response.results[0].longitude === 'number'
  ) {
    result.id = response.results[0].id;
    result.name = response.results[0].name;
    result.latitude = response.results[0].latitude;
    result.longitude = response.results[0].longitude;
  } else {
    throw new TypeError('City not found');
  }

  return result;
};
