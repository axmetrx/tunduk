import Icon from "./Icon.jsx";

// TabItem — астыңкы менюнун бир пункту (иконка + аталыш).
export default function TabItem({ icon, label, active, onClick }) {
  return (
    <button
      type="button"
      className={`tab ${active ? "tab--active" : ""}`.trim()}
      onClick={onClick}
    >
      <Icon name={icon} />
      {label}
    </button>
  );
}
