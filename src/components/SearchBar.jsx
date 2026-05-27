function SearchBar({ value, onChange }) {
  return (
    <label className="field field--compact">
      <span>Поиск по названию</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Введите название договора"
      />
    </label>
  );
}

export default SearchBar;
