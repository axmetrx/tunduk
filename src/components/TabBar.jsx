import { useState } from "react";
import TabItem from "./TabItem.jsx";

// TabBar — астыңкы меню. Активдүү пунктту өзү эстейт.
// "Профиль" басылса — onProfile (чыгуу) чакырылат.
export default function TabBar({ items, onProfile }) {
  const [active, setActive] = useState(items[0]?.id);

  return (
    <nav className="tabbar">
      {items.map((tab) => (
        <TabItem
          key={tab.id}
          icon={tab.icon}
          label={tab.label}
          active={active === tab.id}
          onClick={() => {
            setActive(tab.id);
            if (tab.id === "profile" && onProfile) onProfile();
          }}
        />
      ))}
    </nav>
  );
}
