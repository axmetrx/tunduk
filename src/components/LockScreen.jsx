import { useState, useEffect, useRef, useCallback } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";
import {
  authenticateWithFaceId,
  hasFaceIdCredential,
  isFaceIdSupported,
} from "../utils/faceId.js";

// LockScreen — ПИН-код жана Face ID киргизүү экраны.
export default function LockScreen({ pin, hint }) {
  const [notice, setNotice] = useState("");
  const bioBusy = useRef(false);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  const runFaceId = useCallback(async (isAuto = false) => {
    if (bioBusy.current) return;
    bioBusy.current = true;
    try {
      const res = await authenticateWithFaceId();
      if (res.ok) {
        pin.unlock();
        return;
      }
      if (res.reason === "unsupported") {
        if (!isAuto) setNotice("Face ID недоступен на этом устройстве");
      } else if (res.reason === "cancelled") {
        setNotice(isAuto ? "Нажмите на иконку Face ID для входа" : "Вход по Face ID отменён");
      } else if (!isAuto) {
        setNotice("Не удалось войти по Face ID");
      }
    } finally {
      bioBusy.current = false;
    }
  }, [pin]);

  // Автоматически запрашиваем Face ID при открытии PWA, если он уже настроен
  useEffect(() => {
    let active = true;
    (async () => {
      if (!hasFaceIdCredential()) return;
      const supported = await isFaceIdSupported();
      if (active && supported) {
        runFaceId(true);
      }
    })();
    return () => { active = false; };
  }, [runFaceId]);

  const onBio = () => runFaceId(false);
  const onRestore = () => setNotice(`Демо ПИН-код: ${hint}`);

  return (
    <section className="lock">
      <h1 className="lock__title">Введите ПИН-код</h1>

      <PinDots
        length={pin.pinLength}
        filled={pin.entered.length}
        error={pin.error}
      />

      {/* Ката же билдирүү. Орду ар дайым турат, экран секирбейт */}
      <p className={`lock__msg ${pin.error ? "lock__msg--error" : ""}`} role="alert">
        {pin.error ? "Неверный ПИН-код" : notice}
      </p>

      <Keypad
        onDigit={pin.addDigit}
        onDelete={pin.removeDigit}
        onBio={onBio}
      />

      <p className="lock__forgot">Забыли ПИН-код?</p>
      <button type="button" className="lock__restore" onClick={onRestore}>
        Восстановить доступ
      </button>
    </section>
  );
}
