export default function ExpenseFilters({ filters, setFilters }) {
  return (
    <div className="filters">
      <input
        className="input"
        placeholder="Buscar por título o nota..."
        value={filters.q}
        onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
      />

      <select
        className="input"
        value={filters.category}
        onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
      >
        <option value="all">Todas</option>
        <option value="comida">Comida</option>
        <option value="transporte">Transporte</option>
        <option value="hogar">Hogar</option>
        <option value="salud">Salud</option>
        <option value="otros">Otros</option>
      </select>
    </div>
  );
}
