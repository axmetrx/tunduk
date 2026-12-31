import Icon from "./Icon.jsx";
import TabBar from "./TabBar.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { TABS, USER_PROFILE } from "../data/content.js";

export default function ProfileScreen({ theme, onThemeChange, onLogout }) {
  return (
    <main className="app">
      <div className="screen-head">
        <h1 className="screen-head__title">Профиль</h1>
      </div>

      <div className="profile-hero">
        <div className="profile-hero__avatar">ТА</div>
        <div>
          <p className="profile-hero__name">{USER_PROFILE.fullName}</p>
          <p className="profile-hero__meta">ПИН: {USER_PROFILE.pin}</p>
          <p className="profile-hero__meta">{USER_PROFILE.phone}</p>
        </div>
      </div>

      <SectionTitle>Оформление (День / Ночь)</SectionTitle>
      <div className="theme-switch" role="group" aria-label="Тема оформления">
        <button
          type="button"
          className={`theme-switch__btn ${theme === "light" ? "theme-switch__btn--active" : ""}`}
          onClick={() => onThemeChange("light")}
        >
          ☀️ Светлая
        </button>
        <button
          type="button"
          className={`theme-switch__btn ${theme === "dark" ? "theme-switch__btn--active" : ""}`}
          onClick={() => onThemeChange("dark")}
        >
          🌙 Тёмная
        </button>
      </div>

      <div className="card-list">
        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="shield" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Электронная подпись (ОЭП)</p>
            <p className="list-item__sub">{USER_PROFILE.oepStatus}</p>
          </div>
          <span className="badge-ok">Активна</span>
        </div>

        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="profile" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Вход по Face ID</p>
            <p className="list-item__sub">Включён при запуске приложения</p>
          </div>
          <span className="badge-ok">Вкл</span>
        </div>
      </div>

      <button type="button" className="danger-btn" onClick={onLogout}>
        Выйти / Заблокировать приложение
      </button>

      <TabBar items={TABS} activeTab="profile" />
    </main>
  );
}
