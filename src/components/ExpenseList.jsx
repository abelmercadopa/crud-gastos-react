import { Link } from "react-router-dom";

function money(n) {
  return new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(n);
}

export default function ExpenseList({ items, onDelete }) {
  if (!items.length) return <p className="info">No hay gastos registrados.</p>;

  const total = items.reduce((acc, x) => acc + Number(x.amount || 0), 0);

  return (
    <>
      <div className="row between">
        <p className="info">Registros: <b>{items.length}</b></p>
        <p className="info">Total: <b>{money(total)}</b></p>
      </div>

      <div className="list">
        {items.map((x) => (
          <article className="item" key={x.id}>
            <div className="row between">
              <div>
                <h3 className="h3">{x.title}</h3>
                <p className="muted">
                  {x.category} • {new Date(x.date).toLocaleDateString("es-PE")}
                </p>
                {x.notes && <p className="notes">{x.notes}</p>}
              </div>

              <div className="right">
                <p className="amount">{money(Number(x.amount))}</p>
                <div className="row gap">
                  <Link className="btn ghost" to={`/edit/${x.id}`}>Editar</Link>
                  <button className="btn danger" onClick={() => onDelete(x.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
