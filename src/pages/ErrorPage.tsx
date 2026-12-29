import { Link } from 'react-router-dom';

export function ErrorPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>
        The page you requested does not exist. <Link to="/">Go home</Link>
      </p>
    </section>
  );
}
