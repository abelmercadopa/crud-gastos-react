import { useEffect, useMemo, useState } from "react";
import { validateExpense } from "../utils/validators";

const empty = {
  title: "",
  amount: "",
  category: "comida",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
};

export default function ExpenseForm({ initialValues, loading, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title ?? "",
        amount: String(initialValues.amount ?? ""),
        category: initialValues.category ?? "comida",
        date: (initialValues.date ?? new Date().toISOString()).slice(0, 10),
        notes: initialValues.notes ?? "",
      });
    } else {
      setForm(empty);
    }
  }, [initialValues]);

  const validation = useMemo(() => validateExpense(form), [form]);

  const handleChange = (k) => (e) => {
    setTouched(true);
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);

    const v = validateExpense(form);
    if (!v.ok) {
      setError(v.message);
      return;
    }
    setError("");

    await onSubmit({
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: new Date(form.date).toISOString(),
      notes: form.notes.trim(),
    });
  };

  return (
    <form className="form" onSubmit={submit}>
      {error && <p className="error">{error}</p>}
      {!error && touched && !validation.ok && <p className="error">{validation.message}</p>}

      <label className="label">
        Título
        <input
          className="input"
          value={form.title}
          onChange={handleChange("title")}
          placeholder="Ej: Almuerzo"
          disabled={loading}
        />
      </label>

      <div className="grid2">
        <label className="label">
          Monto (S/)
          <input
            className="input"
            value={form.amount}
            onChange={handleChange("amount")}
            placeholder="Ej: 15"
            inputMode="decimal"
            disabled={loading}
          />
        </label>

        <label className="label">
          Categoría
          <select className="input" value={form.category} onChange={handleChange("category")} disabled={loading}>
            <option value="comida">Comida</option>
            <option value="transporte">Transporte</option>
            <option value="hogar">Hogar</option>
            <option value="salud">Salud</option>
            <option value="otros">Otros</option>
          </select>
        </label>
      </div>

      <label className="label">
        Fecha
        <input className="input" type="date" value={form.date} onChange={handleChange("date")} disabled={loading} />
      </label>

      <label className="label">
        Notas (opcional)
        <textarea
          className="input"
          rows={3}
          value={form.notes}
          onChange={handleChange("notes")}
          placeholder="Ej: menú del día"
          disabled={loading}
        />
      </label>

      <div className="row gap">
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button className="btn ghost" type="button" onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
