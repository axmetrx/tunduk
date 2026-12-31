import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import usePinLock from "./hooks/usePinLock.js";
import IconSprite from "./components/IconSprite.jsx";
import OfflineBanner from "./components/OfflineBanner.jsx";
import LockScreen from "./components/LockScreen.jsx";
import HomeScreen from "./components/HomeScreen.jsx";
import IdCardScreen from "./components/IdCardScreen.jsx";
import DocumentsScreen from "./components/DocumentsScreen.jsx";
import DocumentDetailScreen from "./components/DocumentDetailScreen.jsx";
import ServicesScreen from "./components/ServicesScreen.jsx";
import ProfileScreen from "./components/ProfileScreen.jsx";
import FinesScreen from "./components/FinesScreen.jsx";
import NotificationsScreen from "./components/NotificationsScreen.jsx";
import HelpScreen from "./components/HelpScreen.jsx";
import { DEMO_PASSWORD } from "./config.js";

const THEME_KEY = "tunduk_theme";

export default function App() {
  const pin = usePinLock(DEMO_PASSWORD);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }, [theme]);

  return (
    <>
      <IconSprite />
      <OfflineBanner />

      {pin.unlocked ? (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/documents" element={<DocumentsScreen />} />
            <Route path="/services" element={<ServicesScreen />} />
            <Route
              path="/profile"
              element={
                <ProfileScreen
                  theme={theme}
                  onThemeChange={setTheme}
                  onLogout={pin.lock}
                />
              }
            />
            <Route path="/id-card" element={<IdCardScreen />} />
            <Route path="/document/:id" element={<DocumentDetailScreen />} />
            <Route path="/fines" element={<FinesScreen />} />
            <Route path="/notifications" element={<NotificationsScreen />} />
            <Route path="/help" element={<HelpScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      ) : (
        <LockScreen pin={pin} hint={DEMO_PASSWORD} />
      )}
    </>
  );
}
