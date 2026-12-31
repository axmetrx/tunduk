import BackHeader from "./BackHeader.jsx";
import Icon from "./Icon.jsx";
import { NOTIFICATIONS } from "../data/content.js";

export default function NotificationsScreen() {
  return (
    <div className="page">
      <BackHeader title="Уведомления" />
      <div className="page__body">
        <div className="card-list">
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className="list-item">
              <span className="list-item__ico">
                <Icon name="bell" />
              </span>
              <div className="list-item__body">
                <p className="list-item__title">{n.title}</p>
                <p className="list-item__sub">{n.text}</p>
                <p className="list-item__sub" style={{ marginTop: 4, fontSize: 12 }}>{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
