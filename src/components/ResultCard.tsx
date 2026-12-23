import type { JSX } from 'react/jsx-runtime';
import type { ResultItem } from '../types';
import { Link, useSearchParams } from 'react-router';

type ResultCardProps = {
  resultItem: ResultItem;
  id: string;
};

export const ResultCard = (props: ResultCardProps): JSX.Element => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') ?? '';
  const page = searchParams.get('page') ?? '1';

  let detailsParams = `character/${props.id}?page=${page}`;
  if (name) {
    detailsParams = `${detailsParams}&name=${name}`;
  }

  return (
    <li key={props.id} className="resultItem">
      <img src={props.resultItem.image} alt="character"></img>
      <div>name: {props.resultItem.name}</div>
      <Link className="details-link" to={detailsParams}>
        Details -&raquo;
      </Link>
    </li>
  );
};
