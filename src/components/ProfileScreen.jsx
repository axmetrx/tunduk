import { useState } from "react";
import Icon from "./Icon.jsx";
import TabBar from "./TabBar.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { haptic } from "../utils/haptics.js";
import { TABS, USER_PROFILE } from "../data/content.js";

const FACEID_KEY = "tunduk_faceid_enabled";
const PUSH_KEY = "tunduk_push_enabled";

export default function ProfileScreen({ theme, onThemeChange, onLogout }) {
  const [copiedPin, setCopiedPin] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(() => {
    try { return localStorage.getItem(FACEID_KEY) !== "0"; } catch { return true; }
  });
  const [pushEnabled, setPushEnabled] = useState(() => {
    try { return localStorage.getItem(PUSH_KEY) !== "0"; } catch { return true; }
  });

  const copyPin = () => {
    haptic(10);
    navigator.clipboard?.writeText(USER_PROFILE.pin).catch(() => {});
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 1800);
  };

  const toggleFaceId = () => {
    haptic(8);
    setFaceIdEnabled((prev) => {
      const next = !prev;
      try { localStorage.setItem(FACEID_KEY, next ? "1" : "0"); } catch {}
      return next;
    });
  };

  const togglePush = () => {
    haptic(8);
    setPushEnabled((prev) => {
      const next = !prev;
      try { localStorage.setItem(PUSH_KEY, next ? "1" : "0"); } catch {}
      return next;
    });
  };

  return (
    <main className="app">
      <div className="screen-head">
        <h1 className="screen-head__title">Профиль</h1>
      </div>

      <div className="profile-hero">
        <div className="profile-hero__avatar">ТА</div>
        <div className="profile-hero__info">
          <p className="profile-hero__name">{USER_PROFILE.fullName}</p>
          <div className="profile-hero__pin-row">
            <span className="profile-hero__meta">ПИН: {USER_PROFILE.pin}</span>
            <button type="button" className="pin-copy-btn" onClick={copyPin} aria-label="Скопировать ПИН">
              <Icon name={copiedPin ? "check" : "copy"} className="ico--sm" />
            </button>
          </div>
          <span className="badge-ok" style={{ marginTop: 6 }}>Подтверждён (ЕСИ)</span>
        </div>
      </div>

      <SectionTitle>Оформление (День / Ночь)</SectionTitle>
      <div className="theme-switch" role="group" aria-label="Тема оформления">
        <button
          type="button"
          className={`theme-switch__btn ${theme === "light" ? "theme-switch__btn--active" : ""}`}
          onClick={() => { haptic(8); onThemeChange("light"); }}
        >
          <Icon name="sun" className="ico--sm" />
          Светлая
        </button>
        <button
          type="button"
          className={`theme-switch__btn ${theme === "dark" ? "theme-switch__btn--active" : ""}`}
          onClick={() => { haptic(8); onThemeChange("dark"); }}
        >
          <Icon name="moon" className="ico--sm" />
          Тёмная
        </button>
      </div>

      <SectionTitle>Личные данные</SectionTitle>
      <div className="card-list">
        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="profile" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Номер телефона</p>
            <p className="list-item__sub">{USER_PROFILE.phone}</p>
          </div>
        </div>

        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="house" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Адрес регистрации</p>
            <p className="list-item__sub">Чуйская обл., Сокулукский р-н, с. Ак-Джол</p>
          </div>
        </div>
      </div>

      <SectionTitle>Безопасность и настройки</SectionTitle>
      <div className="card-list">
        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="lock" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Вход по Face ID</p>
            <p className="list-item__sub">Быстрая разблокировка при входе</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={faceIdEnabled}
            className={`switch ${faceIdEnabled ? "switch--on" : ""}`}
            onClick={toggleFaceId}
          >
            <span className="switch__thumb" />
          </button>
        </div>

        <div className="list-item">
          <span className="list-item__ico">
            <Icon name="bell" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Уведомления</p>
            <p className="list-item__sub">Штрафы, статусы заявок и справок</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={pushEnabled}
            className={`switch ${pushEnabled ? "switch--on" : ""}`}
            onClick={togglePush}
          >
            <span className="switch__thumb" />
          </button>
        </div>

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
            <Icon name="doc" />
          </span>
          <div className="list-item__body">
            <p className="list-item__title">Активные сессии</p>
            <p className="list-item__sub">Текущее устройство (PWA) • Онлайн</p>
          </div>
        </div>
      </div>

      <button type="button" className="danger-btn" onClick={onLogout}>
        Выйти / Заблокировать приложение
      </button>

      <p className="app-version">Түндүк PWA • Версия 4.12.0</p>

      <TabBar items={TABS} activeTab="profile" />
    </main>
  );
}
