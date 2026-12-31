import Icon from "./Icon.jsx";

export default function SearchBar({ placeholder, value, onChange, onSubmit, onQrClick }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value || "");
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <Icon name="search" className="search__icon" />
      <input
        className="search__input"
        type="search"
        placeholder={placeholder}
        aria-label="Поиск"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
      />
      <button
        type="button"
        onClick={onQrClick}
        aria-label="QR"
        style={{ background: "none", border: "none", padding: 0, display: "grid", placeItems: "center" }}
      >
        <Icon name="qr" className="search__qr" />
      </button>
    </form>
  );
}
