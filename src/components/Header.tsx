import { NavLink } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

export const Header = (): JSX.Element => {
  return (
    <header>
      <h1>Character Catalog</h1>
      <nav>
        <NavLink
          to="/about"
          className={({ isActive, isPending }) =>
            isPending ? 'pending-link' : isActive ? 'active-link' : ''
          }
        >
          About
        </NavLink>
        <NavLink
          to="/"
          className={({ isActive, isPending }) =>
            isPending ? 'pending-link' : isActive ? 'active-link' : ''
          }
        >
          Home
        </NavLink>
      </nav>
    </header>
  );
};
