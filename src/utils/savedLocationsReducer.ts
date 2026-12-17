import type { ForecastResponse } from '../api/forecast';
import type { SavedLocation } from '../types';

export type SavedLocationsState = {
  locationsList: SavedLocation[];
};

export type SavedLocationsAction =
  | {
      type: 'added';
      location: SavedLocation;
    }
  | {
      type: 'removed';
      id: string;
    }
  | {
      type: 'fetchStarted';
      id: string;
    }
  | {
      type: 'fetchSucceeded';
      weather: ForecastResponse;
      id: string;
    }
  | {
      type: 'fetchFailed';
      id: string;
      errorMessage: string;
    };

export function savedLocationsReducer(
  state: SavedLocationsState,
  action: SavedLocationsAction,
): SavedLocationsState {
  switch (action.type) {
    case 'added': {
      const addedList = updateList(state.locationsList, action.location);
      return {
        locationsList: addedList,
      };
    }

    case 'removed': {
      const removedList = state.locationsList.filter((item) => item.id !== action.id);
      return { locationsList: removedList };
    }

    case 'fetchStarted': {
      return {
        locationsList: updateLocation(state.locationsList, action.id, startFetch),
      };
    }

    case 'fetchSucceeded': {
      return {
        locationsList: updateLocation(state.locationsList, action.id, (item) =>
          succeedFetch(item, action.weather),
        ),
      };
    }

    case 'fetchFailed': {
      return {
        locationsList: updateLocation(state.locationsList, action.id, (item) =>
          failFetch(item, action.errorMessage),
        ),
      };
    }

    default:
      return state;
  }
}

const updateList = (list: SavedLocation[], newItem: SavedLocation) => {
  let newList: SavedLocation[] = [];
  if (list.some((item) => item.id === newItem.id)) {
    newList = list.map((item) => (item.id === newItem.id ? newItem : item));
  } else {
    newList = [...list, newItem];
  }
  return newList;
};

const updateLocation = (
  list: SavedLocation[],
  id: string,

  itemAction: (item: SavedLocation) => SavedLocation,
): SavedLocation[] => {
  const newList = list.map((item) => {
    return item.id === id ? itemAction(item) : item;
  });
  return newList;
};

const startFetch = (item: SavedLocation) => {
  const newItem: SavedLocation = {
    ...item,
    status: 'loading',
    error: undefined,
  };
  return newItem;
};

const succeedFetch = (item: SavedLocation, weather: ForecastResponse) => {
  const newItem: SavedLocation = {
    ...item,
    error: undefined,
    status: 'success',
    weather: weather,
  };
  return newItem;
};

const failFetch = (item: SavedLocation, errorMessage: string) => {
  const newItem: SavedLocation = {
    ...item,
    error: errorMessage,
    status: 'error',
  };
  return newItem;
};
