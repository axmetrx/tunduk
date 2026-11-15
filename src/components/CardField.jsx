// CardField — картадагы бир сап: үстүндө жазуу, астында маани.
export default function CardField({ label, value }) {
  return (
    <div className="idf">
      <div className="idf__label">{label}</div>
      <div className="idf__value">{value}</div>
    </div>
  );
}
