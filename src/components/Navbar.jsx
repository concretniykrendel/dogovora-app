import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          Агенство 21 век
        </NavLink>
        <nav className="navbar__links" aria-label="Основная навигация">
          <NavLink to="/" className="navbar__link">
            Главная
          </NavLink>
          <NavLink to="/contracts" className="navbar__link">
            Договоры
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
