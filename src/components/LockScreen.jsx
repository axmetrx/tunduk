import { useState, useEffect, useRef, useCallback } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";

// LockScreen — ПИН-код жана Face ID киргизүү экраны.
export default function LockScreen({ pin, hint }) {
  const [notice, setNotice] = useState("");
  const [faceState, setFaceState] = useState("idle"); // idle | scanning | success
  const timers = useRef([]);

  const clearFaceTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  const startFaceId = useCallback(() => {
    clearFaceTimers();
    setFaceState("scanning");
    const t1 = setTimeout(() => setFaceState("success"), 900);
    const t2 = setTimeout(() => {
      setFaceState("idle");
      pin.unlock();
    }, 1350);
    timers.current.push(t1, t2);
  }, [pin]);

  const cancelFaceId = () => {
    clearFaceTimers();
    setFaceState("idle");
  };

  // При входе в PWA сразу запускаем Face ID (если не вышли вручную через Профиль)
  useEffect(() => {
    if (pin.manualLock) return;
    const t = setTimeout(() => startFaceId(), 180);
    return () => {
      clearTimeout(t);
      clearFaceTimers();
    };
  }, [pin.manualLock, startFaceId]);

  const onRestore = () => setNotice(`Демо ПИН-код: ${hint}`);

  return (
    <section className="lock">
      <h1 className="lock__title">Введите ПИН-код</h1>

      <PinDots
        length={pin.pinLength}
        filled={pin.entered.length}
        error={pin.error}
      />

      <p className={`lock__msg ${pin.error ? "lock__msg--error" : ""}`} role="alert">
        {pin.error ? "Неверный ПИН-код" : notice}
      </p>

      <Keypad
        onDigit={pin.addDigit}
        onDelete={pin.removeDigit}
        onBio={startFaceId}
      />

      <p className="lock__forgot">Забыли ПИН-код?</p>
      <button type="button" className="lock__restore" onClick={onRestore}>
        Восстановить доступ
      </button>

      {faceState !== "idle" && (
        <div className="faceid-backdrop" role="dialog" aria-modal="true" aria-label="Face ID">
          <div className={`faceid-card faceid-card--${faceState}`}>
            <div className="faceid-icon-wrap">
              {faceState === "scanning" ? (
                <svg className="faceid-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 16v-4a4 4 0 0 1 4-4h4" />
                  <path d="M32 8h4a4 4 0 0 1 4 4v4" />
                  <path d="M40 32v4a4 4 0 0 1-4 4h-4" />
                  <path d="M16 40h-4a4 4 0 0 1-4-4v-4" />
                  <path d="M18 18v3" />
                  <path d="M30 18v3" />
                  <path d="M24 18v7a2 2 0 0 1-2 2h-1" />
                  <path d="M18 32a8 8 0 0 0 12 0" />
                </svg>
              ) : (
                <svg className="faceid-svg faceid-svg--check" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="24" cy="24" r="18" />
                  <path d="M16 24.5l5.5 5.5L33 18.5" />
                </svg>
              )}
            </div>
            <p className="faceid-label">
              {faceState === "scanning" ? "Face ID" : "Распознано"}
            </p>
            {faceState === "scanning" && (
              <button type="button" className="faceid-cancel" onClick={cancelFaceId}>
                Отмена
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
