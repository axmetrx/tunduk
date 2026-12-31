import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "./TopBar.jsx";
import PromoCarousel from "./PromoCarousel.jsx";
import SearchBar from "./SearchBar.jsx";
import BigButton from "./BigButton.jsx";
import DocumentsSection from "./DocumentsSection.jsx";
import ServicesGrid from "./ServicesGrid.jsx";
import TabBar from "./TabBar.jsx";

import { USER_NAME, PROMOS, SERVICES, TABS, ID_CARD_IMAGE } from "../data/content.js";

export default function HomeScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [story, setStory] = useState(null);

  return (
    <main className="app">
      <TopBar
        userName={USER_NAME}
        onProfile={() => navigate("/profile")}
        onNotifications={() => navigate("/notifications")}
        onHelp={() => navigate("/help")}
      />
      <PromoCarousel items={PROMOS} onSelect={setStory} />
      <SearchBar
        placeholder="Поиск услуг"
        value={query}
        onChange={setQuery}
        onSubmit={(q) => navigate(`/services?q=${encodeURIComponent(q)}`)}
        onQrClick={() => navigate("/id-card")}
      />
      <BigButton icon="camera" onClick={() => navigate("/fines")}>
        Мои штрафы
      </BigButton>
      <DocumentsSection idImage={ID_CARD_IMAGE} />
      <ServicesGrid
        title="Жизненные ситуации"
        items={SERVICES}
        onSelect={(s) => navigate(`/services?q=${encodeURIComponent(s.name)}`)}
      />
      <TabBar items={TABS} activeTab="home" />

      {story && (
        <div className="story-backdrop" onClick={() => setStory(null)} role="dialog" aria-modal="true">
          <div className="story-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="story-card__title">{story.title}</h2>
            <p className="story-card__text">{story.text}</p>
            <button type="button" className="story-card__close" onClick={() => setStory(null)}>
              Понятно
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
