export function validateExpense(form) {
  const title = String(form.title ?? "").trim();
  const amount = Number(form.amount);

  if (!title || title.length < 3) return { ok: false, message: "El título debe tener al menos 3 caracteres." };
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, message: "El monto debe ser un número mayor a 0." };
  if (!form.category) return { ok: false, message: "Selecciona una categoría." };
  if (!form.date) return { ok: false, message: "Selecciona una fecha." };

  return { ok: true, message: "" };
}
