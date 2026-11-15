import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";

// BackHeader — баракчанын жогорку тилкеси: артка баскычы + борбордо аталыш.
// Башка баракчаларда да кайра колдонсо болот.
export default function BackHeader({ title }) {
  const navigate = useNavigate();

  return (
    <header className="pagebar">
      <button
        className="pagebar__back"
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Назад"
      >
        <Icon name="back" />
      </button>
      <h1 className="pagebar__title">{title}</h1>
    </header>
  );
}
