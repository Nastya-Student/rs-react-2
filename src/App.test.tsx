import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App.tsx';
import { productsApi, type Product } from './store/api.ts';
import { clearCart } from './store/cartSlice.ts';
import { store } from './store/store.ts';
import { ThemeProvider } from './theme/ThemeContext.tsx';

const products: Product[] = [
  {
    id: 1,
    title: 'First product',
    price: 10,
    description: 'First description',
    category: 'test',
    image: 'https://example.com/1.png',
    rating: { rate: 4, count: 2 },
  },
  {
    id: 2,
    title: 'Second product',
    price: 20,
    description: 'Second description',
    category: 'test',
    image: 'https://example.com/2.png',
    rating: { rate: 5, count: 3 },
  },
];

function mockFetch(status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn((input: RequestInfo | URL) => {
      const url = input instanceof Request ? input.url : String(input);
      const headers = { 'Content-Type': 'application/json' };
      if (status !== 200) {
        return new Response(JSON.stringify({ error: 'failed' }), { status, headers });
      }
      if (url.endsWith('/products')) {
        return new Response(JSON.stringify(products), { status, headers });
      }
      const id = Number(url.split('/').pop());
      const product = products.find((entry) => entry.id === id);
      return new Response(JSON.stringify(product ?? {}), {
        status: product ? 200 : 404,
        headers,
      });
    }),
  );
}

function renderApp(initialEntries: string[] = ['/']) {
  render(
    <Provider store={store}>
      <ThemeProvider>
        <MemoryRouter initialEntries={initialEntries}>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    </Provider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  store.dispatch(clearCart());
  store.dispatch(productsApi.util.resetApiState());
  mockFetch();
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
});

describe('App', () => {
  it('renders products from the API', async () => {
    renderApp();
    expect(await screen.findByRole('heading', { name: 'First product' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Second product' })).toBeInTheDocument();
  });

  it('adds, changes and removes quantities, updating the cart flyout', async () => {
    const user = userEvent.setup();
    renderApp();
    const addButtons = await screen.findAllByRole('button', { name: 'Add' });

    await user.click(addButtons[0]);
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 1 item · $10.00');
    expect(screen.getByTestId('quantity-1')).toHaveTextContent('1');

    await user.click(screen.getAllByRole('button', { name: 'Increase quantity' })[0]);
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 2 items · $20.00');

    await user.click(screen.getAllByRole('button', { name: 'Decrease quantity' })[0]);
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 1 item · $10.00');

    await user.click(screen.getByRole('button', { name: 'remove' }));
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 0 items · $0.00');
    expect(screen.getAllByRole('button', { name: 'Add' })).toHaveLength(2);
  });
});

describe('App — navigation and errors', () => {
  it('keeps the cart across navigation and toggles the theme', async () => {
    const user = userEvent.setup();
    renderApp();
    const addButtons = await screen.findAllByRole('button', { name: 'Add' });
    await user.click(addButtons[0]);

    await user.click(screen.getByRole('link', { name: 'Cart' }));
    expect(await screen.findByRole('heading', { name: 'First product' })).toBeInTheDocument();
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 1 item · $10.00');

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Cart: 1 item · $10.00');

    await user.click(screen.getByRole('button', { name: /switch to dark theme/iu }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('mini-shop-cart')).toBe('[{"id":1,"quantity":1}]');
  });

  it('renders the error page for unknown routes', () => {
    renderApp(['/does-not-exist']);
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('shows an error message when the API fails', async () => {
    mockFetch(500);
    renderApp();
    expect(await screen.findByText('Could not load products.')).toBeInTheDocument();
  });
});
