import type { JSX } from 'react/jsx-runtime';
import { SearchBlock } from '../components/SearchBlock';
import { ResultList } from '../components/ResultList';
import { Outlet } from 'react-router';

const handleSubmit = () => {};

export const HomePage = (): JSX.Element => {
  return (
    <>
      <SearchBlock onSubmit={handleSubmit} />
      <ResultList list={[]} />
      <Outlet></Outlet>
    </>
  );
};
