import Icon from "./Icon.jsx";
import IconButton from "./IconButton.jsx";

// TopBar — жогорку тилке: колдонуучунун аты + оң жактагы баскычтар.
export default function TopBar({ userName }) {
  return (
    <header className="topbar">
      <button className="topbar__user" type="button">
        {userName}
        <Icon name="chevron" className="ico--sm topbar__chev" />
      </button>

      <div className="topbar__icons">
        <IconButton icon="bell" label="Уведомления" badge={1} />
        <IconButton icon="help" label="Помощь" />
      </div>
    </header>
  );
}
