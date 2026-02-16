import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ExpenseList from "../components/ExpenseList";
import ExpenseFilters from "../components/ExpenseFilters";
import { getExpenses, deleteExpense } from "../services/expensesApi";

export default function Home() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState({ loading: true, error: "" });
  const [filters, setFilters] = useState({ q: "", category: "all" });

  const load = async () => {
    setStatus({ loading: true, error: "" });
    try {
      const data = await getExpenses();
      setItems(data);
      setStatus({ loading: false, error: "" });
    } catch (e) {
      setStatus({ loading: false, error: e?.message || "Error cargando datos" });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return items.filter((x) => {
      const matchQ =
        !q ||
        x.title.toLowerCase().includes(q) ||
        x.notes.toLowerCase().includes(q);
      const matchCat = filters.category === "all" || x.category === filters.category;
      return matchQ && matchCat;
    });
  }, [items, filters]);

  const onDelete = async (id) => {
    const ok = window.confirm("¿Seguro que deseas eliminar este gasto?");
    if (!ok) return;

    setStatus((s) => ({ ...s, loading: true, error: "" }));
    try {
      await deleteExpense(id);
      await load();
    } catch (e) {
      setStatus({ loading: false, error: e?.message || "Error eliminando" });
    }
  };

  return (
    <section className="card">
      <div className="row between">
        <h2 className="h2">Listado</h2>
        <Link className="btn" to="/new">+ Nuevo gasto</Link>
      </div>

      <ExpenseFilters filters={filters} setFilters={setFilters} />

      {status.loading && <p className="info">Cargando...</p>}
      {status.error && <p className="error">{status.error}</p>}

      {!status.loading && !status.error && (
        <ExpenseList items={filtered} onDelete={onDelete} />
      )}
    </section>
  );
}
