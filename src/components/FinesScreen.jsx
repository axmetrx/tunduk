import { useState } from "react";
import BackHeader from "./BackHeader.jsx";
import { USER_PROFILE } from "../data/content.js";

export default function FinesScreen() {
  const [plate, setPlate] = useState("");
  const [checked, setChecked] = useState(false);

  const onCheck = (e) => {
    e.preventDefault();
    setChecked(true);
  };

  return (
    <div className="page">
      <BackHeader title="Мои штрафы" />
      <div className="page__body">
        <div className="status-box">
          <p className="status-box__title">Неоплаченных штрафов нет</p>
          <p className="status-box__sub">
            По ПИН {USER_PROFILE.pin} задолженности в системе «Безопасный город» не найдены.
          </p>
        </div>

        <form className="search" onSubmit={onCheck}>
          <input
            className="search__input"
            type="text"
            placeholder="Проверить авто по госномеру (напр. 01KG123ABC)"
            value={plate}
            onChange={(e) => {
              setPlate(e.target.value.toUpperCase());
              setChecked(false);
            }}
          />
          <button
            type="submit"
            style={{
              border: "none",
              background: "var(--blue)",
              color: "#fff",
              borderRadius: 10,
              padding: "8px 14px",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            Проверить
          </button>
        </form>

        {checked && (
          <div className="status-box">
            <p className="status-box__title">
              {plate ? `По номеру ${plate} штрафов нет` : "Штрафов не найдено"}
            </p>
            <p className="status-box__sub">Данные актуальны на текущий момент</p>
          </div>
        )}
      </div>
    </div>
  );
}
