import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import { createExpense } from "../services/expensesApi";

export default function NewExpense() {
  const navigate = useNavigate();
  const [status, setStatus] = useState({ loading: false, error: "" });

  const onSubmit = async (payload) => {
    setStatus({ loading: true, error: "" });
    try {
      await createExpense(payload);
      navigate("/");
    } catch (e) {
      setStatus({ loading: false, error: e?.message || "Error creando" });
    }
  };

  return (
    <section className="card">
      <h2 className="h2">Nuevo gasto</h2>

      {status.error && <p className="error">{status.error}</p>}

      <ExpenseForm
        initialValues={null}
        loading={status.loading}
        onSubmit={onSubmit}
        onCancel={() => navigate("/")}
      />
    </section>
  );
}
