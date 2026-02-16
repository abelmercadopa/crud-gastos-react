import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="card">
      <h2 className="h2">404</h2>
      <p>No existe esta ruta.</p>
      <Link className="btn" to="/">Volver</Link>
    </section>
  );
}
