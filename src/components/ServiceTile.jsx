import Icon from "./Icon.jsx";

// ServiceTile — "Жашоо кырдаалдары" бир плиткасы (кайра колдонулуучу).
// img болсо — сүрөт, болбосо — спрайттагы иконка.
export default function ServiceTile({ img, icon, name, meta, onClick }) {
  return (
    <button className="tile" type="button" onClick={onClick}>
      {img ? (
        <img className="tile__img" src={img} alt="" draggable={false} />
      ) : (
        <Icon name={icon} className="ico--lg tile__ico" />
      )}
      <span className="tile__name">{name}</span>
      <span className="tile__meta">{meta}</span>
    </button>
  );
}
