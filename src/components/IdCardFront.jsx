import IdCardHead from "./IdCardHead.jsx";
import CardField from "./CardField.jsx";
import Icon from "./Icon.jsx";

// IdCardFront — картанын 1-бети: сол жакта фото + кол тамга,
// оң жакта аты-жөнү.
export default function IdCardFront({ card, data }) {
  return (
    <div className="idcard">
      <IdCardHead republic={data.republic} cardType={data.cardType} />

      <div className="idcard__body">
        <div className="idcard__left">
          <div className="idcard__photo">
            {card.photo ? (
              <img src={card.photo} alt="Фото" />
            ) : (
              <Icon name="profile" />
            )}
          </div>

          <div className="idcard__sign">
            <span>Колу / Подпись / Signature</span>
            <svg viewBox="0 0 90 34" aria-hidden="true">
              <path
                d="M6 26c8-14 14 4 20-4s8-12 12-6-2 16 6 12 10-16 16-10 8 10 16 6"
                fill="none"
                stroke="#1b2540"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="idcard__right">
          {card.fields.map((f, i) => (
            <CardField key={i} label={f.label} value={f.value} />
          ))}
        </div>
      </div>

      <span className="idcard__index">{card.index}</span>
    </div>
  );
}
