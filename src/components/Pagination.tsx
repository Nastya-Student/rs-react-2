import type { JSX } from 'react';

type PaginationProps = {
  pageNumber: number;
  totalPages: number;
  firstPage: boolean;
  lastPage: boolean;
  onClick: (newPage: number) => void;
};

export const Pagination = (props: PaginationProps): JSX.Element => {
  return (
    <div className="pagination">
      <button disabled={props.firstPage} onClick={() => props.onClick(1)}>
        &laquo;
      </button>
      <button disabled={props.firstPage} onClick={() => props.onClick(props.pageNumber - 1)}>
        &lt;
      </button>
      <div>page: {props.pageNumber}</div>
      <div>total pages: {props.totalPages}</div>
      <button disabled={props.lastPage} onClick={() => props.onClick(props.pageNumber + 1)}>
        &gt;
      </button>
      <button disabled={props.lastPage} onClick={() => props.onClick(props.totalPages)}>
        &raquo;
      </button>
    </div>
  );
};
