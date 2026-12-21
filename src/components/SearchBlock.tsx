import type { JSX } from 'react/jsx-runtime';

type SearchBlockProps = {
  onSubmit: (value: string) => void;
};

export const SearchBlock = (props: SearchBlockProps): JSX.Element => {
  return (
    <div>
      <form onSubmit={() => props.onSubmit}>
        <input></input>
        <button>Search</button>
      </form>
    </div>
  );
};
