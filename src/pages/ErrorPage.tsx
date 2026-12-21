import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

export const ErrorPage = (): JSX.Element => {
  return (
    <div className="error-page-title">
      <div>
        <h1>404: Page not found.</h1>
      </div>
      <div>Here is nothing to search.</div>
      <div>Please, go away.</div>

      <Link to="/">Go away</Link>
    </div>
  );
};
