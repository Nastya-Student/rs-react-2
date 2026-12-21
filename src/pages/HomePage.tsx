import type { JSX } from 'react/jsx-runtime';
import { SearchBlock } from '../components/SearchBlock';
import { ResultList } from '../components/ResultList';
import { Outlet, useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';
import type { Result } from '../types';
import { getCharacters } from '../api/getCharacters';

const initialResult: Result = {
  page: 0,
  info: {
    count: 0,
    pages: 1,
    next: null,
    prev: null,
  },
  list: [],
  status: 'idle',
  error: null,
};

export const HomePage = (): JSX.Element => {
  const [searchParams, setSearchParams] = useSearchParams('?page=1');
  const [result, setResult] = useState<Result>(initialResult);

  const handleSubmit = (value: string): void => {
    setResult({ ...result, status: 'loading' });
    setSearchParams(`?name=${value}`);
  };

  const handlePaginationClick = (newPage: number): void => {
    console.log(newPage);
    setSearchParams(`?page=${newPage}`);
  };

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    getCharacters(searchParams, controller.signal)
      .then((response) => {
        if (!ignore) {
          response.status = 'success';
          response.page = Number(searchParams.get('page'));

          setResult(response);
        }
      })
      .catch((error) => {
        if (ignore || error.name === 'AbortError') return;
        setResult((prev) => ({
          ...prev,
          error: error.message,
          status: 'error',
        }));
      });
  }, [searchParams]);

  return (
    <>
      <SearchBlock onSubmit={handleSubmit} />
      <ResultList result={result} onPaginationClick={handlePaginationClick} />
      <Outlet></Outlet>
    </>
  );
};
