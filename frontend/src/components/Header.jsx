import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h1>Garage Guide</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/add-vehicle">Add Vehicle</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;