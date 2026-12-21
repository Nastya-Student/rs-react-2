import type { JSX } from 'react/jsx-runtime';
import type { ResultItem } from '../types';

type ResultCardProps = {
  resultItem: ResultItem;
  key: string;
};

export const ResultCard = (props: ResultCardProps): JSX.Element => {
  return (
    <li key={props.key} className="resultItem">
      <img src={props.resultItem.image} alt="character"></img>
      <div>name: {props.resultItem.name}</div>
    </li>
  );
};
