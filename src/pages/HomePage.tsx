import type { JSX } from 'react/jsx-runtime';
import { SearchBlock } from '../components/SearchBlock';
import { ResultList } from '../components/ResultList';
import { Outlet, useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';
import type { Result } from '../types';
import { getCharacters } from '../api/getCharacters';
import { debounce } from '../debounce';

const initialResult: Result = {
  page: 0,
  info: {
    count: 0,
    pages: 1,
    next: null,
    prev: null,
  },
  list: [],
  status: 'loading',
  error: null,
};

export const HomePage = (): JSX.Element => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [result, setResult] = useState<Result>(initialResult);

  const handleSubmit = debounce((value: string): void => {
    setResult({ ...result, status: 'loading' });
    setSearchParams(`?name=${value}&page=1`);
  }, 700);

  const handlePaginationClick = (newPage: number): void => {
    setSearchParams(`?page=${newPage}`);
  };

  useEffect(() => {
    if (!searchParams.has('page')) {
      setSearchParams(
        (prev) => {
          prev.set('page', '1');
          return prev;
        },
        { replace: true },
      );
    }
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
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [searchParams, setSearchParams]);

  return (
    <>
      <SearchBlock onSubmit={handleSubmit} />
      <div className="result-block">
        <ResultList result={result} onPaginationClick={handlePaginationClick} />
        <Outlet></Outlet>
      </div>
    </>
  );
};
