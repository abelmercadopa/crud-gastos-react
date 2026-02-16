import { readExpenses, writeExpenses, seedIfEmpty } from "../utils/storage";

const DELAY_MS = 450;

function simulateAsync(fn) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // 5% de error aleatorio para probar UI de error
        if (Math.random() < 0.05) throw new Error("Fallo temporal (simulado). Intenta otra vez.");
        resolve(fn());
      } catch (e) {
        reject(e);
      }
    }, DELAY_MS);
  });
}

export async function getExpenses() {
  return simulateAsync(() => {
    seedIfEmpty();
    const data = readExpenses();
    return data.sort((a, b) => new Date(b.date) - new Date(a.date));
  });
}

export async function getExpenseById(id) {
  return simulateAsync(() => {
    const data = readExpenses();
    const found = data.find((x) => String(x.id) === String(id));
    if (!found) throw new Error("Gasto no encontrado.");
    return found;
  });
}

export async function createExpense(payload) {
  return simulateAsync(() => {
    const data = readExpenses();
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const item = { ...payload, id, createdAt: new Date().toISOString() };
    writeExpenses([item, ...data]);
    return item;
  });
}

export async function updateExpense(id, payload) {
  return simulateAsync(() => {
    const data = readExpenses();
    const idx = data.findIndex((x) => String(x.id) === String(id));
    if (idx === -1) throw new Error("No se puede actualizar: no existe.");
    const updated = { ...data[idx], ...payload, id: data[idx].id, updatedAt: new Date().toISOString() };
    const copy = [...data];
    copy[idx] = updated;
    writeExpenses(copy);
    return updated;
  });
}

export async function deleteExpense(id) {
  return simulateAsync(() => {
    const data = readExpenses();
    const next = data.filter((x) => String(x.id) !== String(id));
    writeExpenses(next);
    return true;
  });
}
