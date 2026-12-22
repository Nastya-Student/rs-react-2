import type { JSX } from 'react/jsx-runtime';
import type { ResultItem } from '../types';
import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { getCharacter } from '../api/getCharacter';

export const Details = (): JSX.Element => {
  const [resultItem, setResultItem] = useState<ResultItem>();
  const [errorMessage, setErrorMessage] = useState();
  const { id } = useParams();
  const location = useLocation();

  useEffect(() => {
    let ignore = false;
    if (!id) return;
    const controller = new AbortController();
    getCharacter(id, controller.signal)
      .then((response) => {
        if (!ignore) {
          setResultItem(response);
        }
      })
      .catch((error) => {
        if (ignore || error.name === 'AbortError') return;
        setErrorMessage(error.message);
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [id]);

  if (errorMessage) {
    return <div>{errorMessage}</div>;
  }
  if (String(resultItem?.id) !== id) {
    return <div>Loading...</div>;
  }
  if (!resultItem) {
    return <div>Data not found</div>;
  }

  return (
    <div className="resultItem">
      <h2>Details:</h2>
      <img src={resultItem.image} alt="character"></img>
      <div>
        <div>name: {resultItem.name}</div>
        <div>status: {resultItem.status}</div>
        <div>species: {resultItem.species}</div>
        <div>gender: {resultItem.gender}</div>
        <div>origin: {resultItem.origin}</div>
        <div>location: {resultItem.location}</div>
      </div>

      <Link to={`/${location.search}`}>Close</Link>
    </div>
  );
};
