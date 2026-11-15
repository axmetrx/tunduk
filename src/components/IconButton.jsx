import Icon from "./Icon.jsx";

// IconButton — тегерек иконка-баскыч (коңгуроо, жардам ж.б.).
// badge — үстүндөгү кызыл сан (болбосо көрүнбөйт).
export default function IconButton({ icon, label, badge, onClick }) {
  return (
    <button className="iconbtn" type="button" aria-label={label} onClick={onClick}>
      {badge ? <span className="iconbtn__badge">{badge}</span> : null}
      <Icon name={icon} />
    </button>
  );
}
