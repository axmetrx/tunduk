import { useState, useEffect } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";

// LockScreen — ПИН-код киргизүү экраны. Бүт логика usePinLock хукта,
// бул компонент аны көрсөтөт гана.
export default function LockScreen({ pin, hint }) {
  // Кыска билдирүү (манжа изи / калыбына келтирүү үчүн)
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  const onBio = () => setNotice("Вход по отпечатку недоступен в браузере");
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
