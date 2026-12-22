import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter, Route, Routes } from 'react-router';
import { Details } from './components/Details';
import { Characters } from './testData/allCharacters';
import { HomePage } from './pages/HomePage';
import userEvent from '@testing-library/user-event';
import { debounce } from './debounce';
import { AboutPage } from './pages/AboutPage';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });
});

describe('Details', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows data after load', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () =>
        await {
          id: 2,
          name: 'Morty Smith',
          status: 'Alive',
          species: 'Human',
          type: '',
          gender: 'Male',
          origin: {
            name: 'Earth',
            url: 'https://rickandmortyapi.com/api/location/1',
          },
          location: {
            name: 'Earth',
            url: 'https://rickandmortyapi.com/api/location/20',
          },
          image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
          episode: [
            'https://rickandmortyapi.com/api/episode/1',
            'https://rickandmortyapi.com/api/episode/2',
            // ...
          ],
          url: 'https://rickandmortyapi.com/api/character/2',
          created: '2017-11-04T18:50:21.651Z',
        },
    } as Response);

    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter initialEntries={['/character/2']}>
        <Routes>
          <Route path="character/:id" element={<Details />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(await screen.findByText(/Morty Smith/u)).toBeInTheDocument();
    expect(await screen.findAllByText(/Earth/u)).toHaveLength(2);
    expect(await screen.findByText(/Male/u)).toBeInTheDocument();
    expect(await screen.findByText(/status/u)).toBeInTheDocument();
    expect(await screen.findByText(/Alive/u)).toBeInTheDocument();
    expect(await screen.findByText(/location/u)).toBeInTheDocument();
  });
});

describe('HomePage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the first page of all characters', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => await { ...Characters },
    } as Response);

    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <HomePage></HomePage>
      </MemoryRouter>,
    );

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(await screen.findAllByText(/Details/u)).toHaveLength(20);
    expect(await screen.findAllByRole('img')).toHaveLength(20);
    expect(await screen.findAllByText(/total pages: 42/u)).toHaveLength(2);
  });
});

describe('Pagination', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders number of the page after load data', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => await { ...Characters },
    } as Response);

    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <HomePage></HomePage>
      </MemoryRouter>,
    );

    expect(await screen.findAllByText(/page: 2/u)).toHaveLength(2);
  });

  it('changes page number on click', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => await { ...Characters },
    } as Response);

    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <HomePage></HomePage>
      </MemoryRouter>,
    );

    await screen
      .findAllByText(/Details/u)
      .then(() => user.click(screen.getAllByRole('button', { name: '>' })[0]));

    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringContaining('page=3'),
      expect.anything(),
    );
  });
});

describe('debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('calls once after delay', () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 300);

    debounced('a');
    debounced('ab');

    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(299);
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('ab');
  });
});

describe('AboutPage', () => {
  it('contains RS School link', () => {
    render(
      <MemoryRouter>
        <AboutPage></AboutPage>
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'RS School.' });
    expect(link).toHaveAttribute('href', 'https://rs.school/');
  });
});
