function FilterSelect({ value, onChange }) {
  return (
    <label className="field field--compact">
      <span>Фильтр по статусу</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="Все">Все статусы</option>
        <option value="Действующий">Действующий</option>
        <option value="В ожидании">В ожидании</option>
        <option value="Истек">Истек</option>
        <option value="Черновик">Черновик</option>
      </select>
    </label>
  );
}

export default FilterSelect;
