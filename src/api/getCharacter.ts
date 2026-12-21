import type { ResultItem } from '../types';
import { createResultItem, URL } from './getCharacters';

export const getCharacter = async (id: string, signal: AbortSignal): Promise<ResultItem> => {
  const response = await fetch(`${URL}${id}`, { signal });
  if (!response.ok) {
    throw new Error('http error');
  }
  return createResultItem(await response.json());
};
