import { NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 className="title">CRUD Gastos</h1>
          <p className="subtitle">React + Rutas + Asincronía + localStorage</p>
        </div>

        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Lista
          </NavLink>
          <NavLink to="/new" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Nuevo
          </NavLink>
        </nav>
      </header>

      <main className="main">{children}</main>

      <footer className="footer">
        <small>Hecho por Abel Mercado</small>
      </footer>
    </div>
  );
}
