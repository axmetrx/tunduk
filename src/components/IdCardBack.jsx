import IdCardHead from "./IdCardHead.jsx";
import CardField from "./CardField.jsx";

// IdCardBack — картанын 2-бети: мекеме, номерлер, дарек.
export default function IdCardBack({ card, data }) {
  return (
    <div className="idcard">
      <IdCardHead republic={data.republic} cardType={data.cardType} />

      <div className="idcard__fields">
        {card.fields.map((f, i) => (
          <CardField key={i} label={f.label} value={f.value} />
        ))}
      </div>

      <span className="idcard__index">{card.index}</span>
    </div>
  );
}
