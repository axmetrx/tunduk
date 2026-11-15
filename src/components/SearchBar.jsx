import Icon from "./Icon.jsx";

// SearchBar — издөө талаасы (лупа + QR иконкасы менен).
export default function SearchBar({ placeholder }) {
  return (
    <div className="search">
      <Icon name="search" className="search__icon" />
      <input
        className="search__input"
        type="search"
        placeholder={placeholder}
        aria-label="Поиск"
      />
      <Icon name="qr" className="search__qr" />
    </div>
  );
}
