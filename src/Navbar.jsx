import { Link } from "react-router-dom";
import "./App.css";

function Navbar({ closeMenu }) {
  return (
    <nav id="sideNav">
      <button type="button" id="closeNav" onClick={closeMenu}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          fill="white"
          viewBox="0 0 16 16"
        >
          <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
        </svg>
      </button>

      <ul>
        <li>
          <Link to="/" onClick={closeMenu}>Főoldal</Link>
        </li>
        <li>
          <Link to="/katalogus" onClick={closeMenu}>Eszközkatalógus</Link>
        </li>
        <li>
          <Link to="/rendeles" onClick={closeMenu}>Rendelés</Link>
        </li>
        <li>
          <Link to="/galeria" onClick={closeMenu}>Galéria</Link>
        </li>
        <li>
          <Link to="/profil" onClick={closeMenu}>Profil</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;