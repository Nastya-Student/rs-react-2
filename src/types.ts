export interface ResultItem {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: string;
  location: string;
  image: string;
}

export interface Result {
  page: number;
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  list: ResultItem[];
  status: 'success' | 'loading' | 'error' | 'idle';
  error: string | null;
}
