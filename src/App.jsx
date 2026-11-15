import { BrowserRouter, Routes, Route } from "react-router-dom";
import usePinLock from "./hooks/usePinLock.js";
import IconSprite from "./components/IconSprite.jsx";
import LockScreen from "./components/LockScreen.jsx";
import HomeScreen from "./components/HomeScreen.jsx";
import IdCardScreen from "./components/IdCardScreen.jsx";
import { DEMO_PASSWORD } from "./config.js";

// App — бүт колдонмонун "башы".
// 1) Кирбесе — замак экраны.
// 2) Киргенден кийин — баракчалар (Routes): башкы бет жана ID-карта.
export default function App() {
  const pin = usePinLock(DEMO_PASSWORD);

  return (
    <>
      {/* Иконкалар спрайти — бир жолу коюлат */}
      <IconSprite />

      {pin.unlocked ? (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeScreen onLogout={pin.lock} />} />
            <Route path="/id-card" element={<IdCardScreen />} />
          </Routes>
        </BrowserRouter>
      ) : (
        <LockScreen pin={pin} hint={DEMO_PASSWORD} />
      )}
    </>
  );
}
