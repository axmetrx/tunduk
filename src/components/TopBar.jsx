import Icon from "./Icon.jsx";
import IconButton from "./IconButton.jsx";

export default function TopBar({ userName, onProfile, onNotifications, onHelp }) {
  return (
    <header className="topbar">
      <button className="topbar__user" type="button" onClick={onProfile}>
        {userName}
        <Icon name="chevron" className="ico--sm topbar__chev" />
      </button>

      <div className="topbar__icons">
        <IconButton icon="bell" label="Уведомления" badge={1} onClick={onNotifications} />
        <IconButton icon="help" label="Помощь" onClick={onHelp} />
      </div>
    </header>
  );
}
