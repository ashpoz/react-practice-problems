import './App.css';
import { NavLink } from 'react-router';

function App() {
  return (
    <header>
      <hgroup>
        <h1>React Practice Problems</h1>
        <p>Repo containing interview practice problems for React.js</p>
      </hgroup>
      <nav>
        <ul>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/todo">Todo</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default App;
