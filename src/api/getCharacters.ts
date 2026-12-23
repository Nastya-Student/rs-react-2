import type { Result, ResultItem } from '../types';

export const URL = 'https://rickandmortyapi.com/api/character/';

export const getCharacters = async (
  params: URLSearchParams,
  signal: AbortSignal,
): Promise<Result> => {
  const response = await fetch(`${URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error('http error');
  }
  return createResult(await response.json());
};

const createResult = (obj: unknown): Result => {
  if (typeof obj !== 'object' || obj === null) {
    throw new TypeError('type error');
  }

  const response = obj as Record<string, unknown>;

  if (!Array.isArray(response.results)) {
    throw new TypeError('type error');
  }

  if (response.results.length === 0) {
    throw new Error('Data not found');
  }
  if (typeof response.info !== 'object' || response.info === null) {
    throw new TypeError('type error');
  }

  const result = createResultInfo(response);

  const results = response.results as [];
  results.forEach((element) => {
    if (createResultItem(element)) {
      const item = createResultItem(element);
      result.list.push(item);
    }
  });

  return result;
};

const createResultInfo = (response: Record<string, unknown>): Result => {
  const result: Result = {
    page: 0,
    info: {
      count: 0,
      pages: 0,
      next: null,
      prev: null,
    },
    list: [],
    status: 'loading',
    error: null,
  };

  const info = response.info as Record<string, unknown>;

  if (
    typeof info.count === 'number' &&
    typeof info.pages === 'number' &&
    (typeof info.next === 'string' || info.next === null) &&
    (typeof info.prev === 'string' || info.prev === null)
  ) {
    result.info = {
      count: info.count,
      pages: info.pages,
      next: info.next,
      prev: info.prev,
    };
  } else {
    throw new TypeError('Data not found');
  }

  return result;
};

export const createResultItem = (obj: unknown): ResultItem => {
  if (typeof obj !== 'object' || obj === null) {
    throw new TypeError();
  }

  const result = obj as Record<string, unknown>;

  if (
    !(
      typeof result.id === 'number' &&
      typeof result.name === 'string' &&
      typeof result.status === 'string' &&
      typeof result.species === 'string' &&
      typeof result.gender === 'string' &&
      typeof result.origin === 'object' &&
      typeof result.location === 'object' &&
      result.origin !== null &&
      result.location !== null &&
      typeof result.image === 'string'
    )
  )
    throw new TypeError('type error');

  const origin = result.origin as Record<string, unknown>;
  const location = result.location as Record<string, unknown>;
  if (!(typeof origin.name === 'string' && typeof location.name === 'string'))
    throw new TypeError('type error');

  const resultItem: ResultItem = {
    id: result.id,
    name: result.name,
    status: result.status,
    species: result.species,
    gender: result.gender,
    origin: origin.name,
    location: location.name,
    image: result.image,
  };

  return resultItem;
};
