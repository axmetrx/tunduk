import BackHeader from "./BackHeader.jsx";
import Icon from "./Icon.jsx";

export default function HelpScreen() {
  return (
    <div className="page">
      <BackHeader title="Помощь" />
      <div className="page__body">
        <div className="card-list">
          <div className="list-item">
            <span className="list-item__ico">
              <Icon name="help" />
            </span>
            <div className="list-item__body">
              <p className="list-item__title">Колл-центр ГП «Түндүк»</p>
              <p className="list-item__sub">Короткий номер: 119 (бесплатно по КР)</p>
            </div>
          </div>
          <div className="list-item">
            <span className="list-item__ico">
              <Icon name="doc" />
            </span>
            <div className="list-item__body">
              <p className="list-item__title">Юридическая сила документов</p>
              <p className="list-item__sub">
                Цифровые документы в Түндүк приравнены к бумажным оригиналам на территории КР.
              </p>
            </div>
          </div>
          <div className="list-item">
            <span className="list-item__ico">
              <Icon name="shield" />
            </span>
            <div className="list-item__body">
              <p className="list-item__title">Проверка по QR-коду</p>
              <p className="list-item__sub">
                Потяните синий QR-код вверх на экране документа для предъявления инспектору или в ЦОН.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
