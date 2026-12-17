import type { SavedLocation } from '../types';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';
import { LocationItem } from './LocationItem';

export type SavedLocationsProps = {
  savedLocationsList: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
  dispatch: React.Dispatch<SavedLocationsAction>;
};

export function SavedLocations(props: SavedLocationsProps) {
  if (props.savedLocationsList.length === 0) {
    return (
      <div className="block">
        <h2>Saved Locations</h2>
        <div>no results was found</div>
      </div>
    );
  }

  return (
    <div className="block">
      <h2>Saved Locations</h2>
      <div>
        <ul>
          {props.savedLocationsList.map((location) => (
            <li key={location.id}>
              <LocationItem location={location} dispatch={props.dispatch}></LocationItem>
              <div className="items-buttons">
                <button onClick={() => props.onRemove(location.id)}>Remove</button>
                <button onClick={() => props.onRefresh(location.id)}>Refresh</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
