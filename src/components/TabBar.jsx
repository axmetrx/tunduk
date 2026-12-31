import { useNavigate } from "react-router-dom";
import TabItem from "./TabItem.jsx";

const ROUTES = {
  home: "/",
  docs: "/documents",
  services: "/services",
  profile: "/profile",
};

export default function TabBar({ items, activeTab = "home" }) {
  const navigate = useNavigate();

  return (
    <nav className="tabbar">
      {items.map((tab) => (
        <TabItem
          key={tab.id}
          icon={tab.icon}
          label={tab.label}
          active={activeTab === tab.id}
          onClick={() => navigate(ROUTES[tab.id] || "/")}
        />
      ))}
    </nav>
  );
}
