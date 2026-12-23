import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

export const ErrorPage = (): JSX.Element => {
  return (
    <div className="error-page">
      <h2>404: Page not found.</h2>
      <div className="error-page-description">
        <div>
          <div>Here is nothing to search.</div>
          <div>Please, go away.</div>
        </div>
        <Link to="/">Go away</Link>
      </div>
    </div>
  );
};
