import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import TabBar from "./TabBar.jsx";
import { ALL_DOCUMENTS, TABS } from "../data/content.js";

export default function DocumentsScreen() {
  const navigate = useNavigate();

  return (
    <main className="app">
      <div className="screen-head">
        <h1 className="screen-head__title">Мои документы</h1>
      </div>

      <div className="card-list">
        {ALL_DOCUMENTS.map((doc) => (
          <button
            key={doc.id}
            type="button"
            className="list-item"
            onClick={() => navigate(doc.route || `/document/${doc.id}`)}
          >
            <span className="list-item__ico">
              <Icon name={doc.icon} />
            </span>
            <div className="list-item__body">
              <p className="list-item__title">{doc.title}</p>
              <p className="list-item__sub">{doc.subtitle}</p>
            </div>
            <span className="badge-ok">{doc.status}</span>
            <Icon name="chevron" className="ico--sm list-item__chev" />
          </button>
        ))}
      </div>

      <TabBar items={TABS} activeTab="docs" />
    </main>
  );
}
