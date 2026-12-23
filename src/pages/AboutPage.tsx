import type { JSX } from 'react/jsx-runtime';

export const AboutPage = (): JSX.Element => {
  return (
    <div>
      <h2>About me: </h2>
      <span>I am frontend developer from </span>
      <a href="https://rs.school/">RS School.</a>
    </div>
  );
};
