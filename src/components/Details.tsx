import type { JSX } from 'react/jsx-runtime';
import type { ResultItem } from '../types';

type DetailsProps = {
  resultItem?: ResultItem;
};

export const Details = (props: DetailsProps): JSX.Element => {
  if (!props.resultItem) {
    throw new Error();
  }

  return (
    <div>
      <img src={props.resultItem.image} alt="character"></img>
      <div>name: {props.resultItem.name}</div>
      <div>status: {props.resultItem.status}</div>
      <div>species: {props.resultItem.species}</div>
      <div>gender: {props.resultItem.gender}</div>
      <div>origin: {props.resultItem.origin}</div>
      <div>location: {props.resultItem.location}</div>
    </div>
  );
};
