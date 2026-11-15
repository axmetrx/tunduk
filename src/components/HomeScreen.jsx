import TopBar from "./TopBar.jsx";
import PromoCarousel from "./PromoCarousel.jsx";
import SearchBar from "./SearchBar.jsx";
import BigButton from "./BigButton.jsx";
import DocumentsSection from "./DocumentsSection.jsx";
import ServicesGrid from "./ServicesGrid.jsx";
import TabBar from "./TabBar.jsx";

import { USER_NAME, PROMOS, SERVICES, TABS, ID_CARD_IMAGE } from "../data/content.js";

// HomeScreen — негизги экран. Ар бир бөлүгү өзүнчө компонент.
// onLogout — "Профиль" басылганда чакырылат (кайра паролго).
export default function HomeScreen({ onLogout }) {
  return (
    <main className="app">
      <TopBar userName={USER_NAME} />
      <PromoCarousel items={PROMOS} />
      <SearchBar placeholder="Поиск услуг" />
      <BigButton icon="camera">Мои обращения</BigButton>
      <DocumentsSection idImage={ID_CARD_IMAGE} />
      <ServicesGrid title="Жизненные ситуации" items={SERVICES} />
      <TabBar items={TABS} onProfile={onLogout} />
    </main>
  );
}
