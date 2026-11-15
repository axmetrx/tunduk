import Icon from "./Icon.jsx";

// BigButton — чоң көк баскыч. Сол жакта иконка, оң жакта шеврон.
export default function BigButton({ icon, children, onClick }) {
  return (
    <button className="bigbtn" type="button" onClick={onClick}>
      {icon ? <Icon name={icon} /> : null}
      {children}
      <Icon name="chevron" className="bigbtn__chev" />
    </button>
  );
}
