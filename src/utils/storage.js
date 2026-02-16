const KEY = "crud_gastos_v1";

export function readExpenses() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeExpenses(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function seedIfEmpty() {
  const current = readExpenses();
  if (current.length) return;

  const now = new Date();
  const seed = [
    {
      id: "seed-1",
      title: "Almuerzo",
      amount: 15,
      category: "comida",
      date: new Date(now.getTime() - 86400000).toISOString(),
      notes: "Menú",
      createdAt: new Date().toISOString(),
    },
    {
      id: "seed-2",
      title: "Pasaje",
      amount: 6,
      category: "transporte",
      date: new Date(now.getTime() - 2 * 86400000).toISOString(),
      notes: "Ida y vuelta",
      createdAt: new Date().toISOString(),
    },
  ];

  writeExpenses(seed);
}
