import { useNavigate } from "react-router-dom";
import SectionTitle from "./SectionTitle.jsx";
import Icon from "./Icon.jsx";

// DocumentsSection — "Мои документы" бөлүмү:
// сол жакта ID-карта сүрөтү (басса — ID баракчасына өтөт), оң жакта "Смотреть все".
export default function DocumentsSection({ idImage }) {
  const navigate = useNavigate();

  return (
    <>
      <SectionTitle>Мои документы</SectionTitle>

      <div className="docs">
        <button
          className="doc doc--id"
          type="button"
          onClick={() => navigate("/id-card")}
        >
          <img className="doc__img" src={idImage} alt="ID-карта" />
        </button>

        <button className="doc doc--all" type="button">
          Смотреть все
          <Icon name="chevron" className="ico--sm doc__chev" />
        </button>
      </div>

      <button className="linkrow" type="button">
        Все документы
        <Icon name="chevron" className="ico--sm" />
      </button>
    </>
  );
}
