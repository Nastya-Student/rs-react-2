import { NavLink, useLocation } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

export const Header = (): JSX.Element => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header>
      <h1>Character Catalog</h1>
      <nav>
        <NavLink to="/about" className={isHomePage ? 'inactive' : 'nav-link'}>
          About
        </NavLink>
        <NavLink to="/home" className={isHomePage ? 'nav-link' : 'inactive'}>
          Home
        </NavLink>
      </nav>
    </header>
  );
};
