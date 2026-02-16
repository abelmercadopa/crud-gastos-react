import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import { getExpenseById, updateExpense } from "../services/expensesApi";

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState({ loading: true, error: "" });
  const [item, setItem] = useState(null);

  useEffect(() => {
    (async () => {
      setStatus({ loading: true, error: "" });
      try {
        const data = await getExpenseById(id);
        setItem(data);
        setStatus({ loading: false, error: "" });
      } catch (e) {
        setStatus({ loading: false, error: e?.message || "No encontrado" });
      }
    })();
  }, [id]);

  const onSubmit = async (payload) => {
    setStatus({ loading: true, error: "" });
    try {
      await updateExpense(id, payload);
      navigate("/");
    } catch (e) {
      setStatus({ loading: false, error: e?.message || "Error actualizando" });
    }
  };

  return (
    <section className="card">
      <h2 className="h2">Editar gasto</h2>

      {status.loading && <p className="info">Cargando...</p>}
      {status.error && <p className="error">{status.error}</p>}

      {!status.loading && !status.error && (
        <ExpenseForm
          initialValues={item}
          loading={status.loading}
          onSubmit={onSubmit}
          onCancel={() => navigate("/")}
        />
      )}
    </section>
  );
}
