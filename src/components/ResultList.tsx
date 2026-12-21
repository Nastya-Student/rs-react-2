import type { JSX } from 'react/jsx-runtime';
import type { ResultItem } from '../types';
import { ResultCard } from './ResultCard';

type ResultListProps = {
  list: ResultItem[];
};

export const ResultList = (props: ResultListProps): JSX.Element => {
  return (
    <div>
      <ul>
        {props.list.map((item) => (
          <ResultCard resultItem={item} key={item.id}></ResultCard>
        ))}
      </ul>
    </div>
  );
};
