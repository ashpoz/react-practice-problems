import { NavLink } from 'react-router';

type HeaderProps = {
  heading: string;
};
const Header = ({ heading }: HeaderProps) => {
  return (
    <header>
      <NavLink to="/">
        <span aria-hidden="true"> ← </span>Back Home
      </NavLink>
      <h1>{heading}</h1>
    </header>
  );
};

export default Header;
