import { useState, type SubmitEvent } from 'react';
import type { JSX } from 'react/jsx-runtime';

type SearchBlockProps = {
  onSubmit: (value: string) => void;
};

export const SearchBlock = (props: SearchBlockProps): JSX.Element => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    props.onSubmit(value);
  };

  return (
    <div className="search-block">
      <form onSubmit={handleSubmit}>
        <label htmlFor="character-input">name:</label>
        <input
          type="text"
          name="character"
          value={value}
          placeholder="type a name"
          id="character-input"
          onChange={(e) => setValue(e.target.value)}
        ></input>
        <button>Search</button>
      </form>
    </div>
  );
};
