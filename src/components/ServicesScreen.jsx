import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "./Icon.jsx";
import SearchBar from "./SearchBar.jsx";
import TabBar from "./TabBar.jsx";
import { ALL_SERVICES, TABS } from "../data/content.js";

export default function ServicesScreen() {
  const [params] = useSearchParams();
  const initialQuery = params.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [requested, setRequested] = useState("");

  const filtered = ALL_SERVICES.filter((s) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.meta.toLowerCase().includes(q)
    );
  });

  return (
    <main className="app">
      <div className="screen-head">
        <h1 className="screen-head__title">Госуслуги</h1>
      </div>

      <SearchBar
        placeholder="Поиск государственных услуг"
        value={query}
        onChange={setQuery}
      />

      {requested && (
        <div className="status-box" style={{ marginBottom: 14, padding: "14px 16px" }}>
          <p className="status-box__title" style={{ fontSize: 15 }}>Запрос сформирован</p>
          <p className="status-box__sub">Услуга «{requested}» доступна в режиме онлайн.</p>
        </div>
      )}

      <div className="card-list">
        {filtered.map((s) => (
          <button
            key={s.name}
            type="button"
            className="list-item"
            onClick={() => setRequested(s.name)}
          >
            <span className="list-item__ico">
              <Icon name={s.icon} />
            </span>
            <div className="list-item__body">
              <p className="list-item__title">{s.name}</p>
              <p className="list-item__sub">{s.category} • {s.meta}</p>
            </div>
            <Icon name="chevron" className="ico--sm list-item__chev" />
          </button>
        ))}

        {filtered.length === 0 && (
          <div className="status-box">
            <p className="status-box__title">Ничего не найдено</p>
            <p className="status-box__sub">Попробуйте изменить поисковый запрос</p>
          </div>
        )}
      </div>

      <TabBar items={TABS} activeTab="services" />
    </main>
  );
}
