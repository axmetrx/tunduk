// IdCardHead — картанын жогорку жагы: эмблема + аталыштар.
// Эки бетте тең колдонулат.
export default function IdCardHead({ republic, cardType }) {
  return (
    <div className="idcard__head">
      <div className="idcard__brand">
        <img className="idcard__emblem" src="/icons/icon.svg" alt="" />
        <div className="idcard__republic">
          {republic.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>

      <div className="idcard__type">
        {cardType.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
}
