import type { JSX } from 'react/jsx-runtime';
import type { Result } from '../types';
import { ResultCard } from './ResultCard';
import { Pagination } from './Pagination';

type ResultListProps = {
  result: Result | undefined;
  onPaginationClick: (page: number) => void;
};

export const ResultList = (props: ResultListProps): JSX.Element => {
  if (!props.result) {
    return <div>No characters were found</div>;
  }

  if (props.result.status === 'error') {
    return <div>{props.result.error}</div>;
  }

  if (props.result.status === 'loading') {
    return <div>Loading...</div>;
  }

  return (
    <div className="result-list">
      <Pagination
        pageNumber={props.result.page}
        totalPages={props.result.info.pages}
        firstPage={props.result.info.prev === null}
        lastPage={props.result.info.next === null}
        onClick={props.onPaginationClick}
      ></Pagination>
      <div>
        <ul className="result-list-data">
          {props.result.list.map((item) => (
            <ResultCard resultItem={item} id={String(item.id)} key={String(item.id)}></ResultCard>
          ))}
        </ul>
      </div>
      <Pagination
        pageNumber={props.result.page}
        totalPages={props.result.info.pages}
        firstPage={props.result.info.prev === null}
        lastPage={props.result.info.next === null}
        onClick={props.onPaginationClick}
      ></Pagination>
    </div>
  );
};
