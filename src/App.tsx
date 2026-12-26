import { Link, Route, Routes } from 'react-router-dom';
import { CartFlyout } from './components/CartFlyout.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { CartPage } from './pages/CartPage.tsx';
import { ErrorPage } from './pages/ErrorPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { useTheme } from './theme/ThemeContext.tsx';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">
          Mini-shop
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/about">About</Link>
        </nav>
        <button type="button" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
      <CartFlyout />
    </div>
  );
}
