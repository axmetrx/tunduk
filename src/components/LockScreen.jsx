import { useState, useEffect, useRef, useCallback } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";

// LockScreen — ПИН-код жана Face ID киргизүү экраны.
export default function LockScreen({ pin, hint }) {
  const [notice, setNotice] = useState("");
  const [faceState, setFaceState] = useState("idle"); // idle | scanning | success | closing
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
    const t1 = setTimeout(() => setFaceState("success"), 780);
    const t2 = setTimeout(() => setFaceState("closing"), 1280);
    const t3 = setTimeout(() => {
      setFaceState("idle");
      pin.unlock();
    }, 1480);
    timers.current.push(t1, t2, t3);
  }, [pin]);

  const cancelFaceId = () => {
    clearFaceTimers();
    setFaceState("idle");
  };

  // При входе в PWA сразу запускаем Face ID (если не вышли вручную через Профиль)
  useEffect(() => {
    if (pin.manualLock) return;
    const t = setTimeout(() => startFaceId(), 160);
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
        <div
          className={`faceid-backdrop faceid-backdrop--${faceState}`}
          role="dialog"
          aria-modal="true"
          aria-label="Face ID"
          onClick={cancelFaceId}
        >
          <div
            className={`faceid-card faceid-card--${faceState}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="faceid-icon-wrap">
              {faceState === "scanning" ? (
                <svg className="faceid-svg faceid-svg--scan" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* 4 уголка рамки Face ID */}
                  <path className="fid-corners" d="M10 21v-6a5 5 0 0 1 5-5h6M43 10h6a5 5 0 0 1 5 5v6M54 43v6a5 5 0 0 1-5 5h-6M21 54h-6a5 5 0 0 1-5-5v-6" />
                  {/* Глаза, нос и улыбка — плавно двигаются при сканировании */}
                  <g className="fid-face">
                    <path d="M23 23v4.5" />
                    <path d="M41 23v4.5" />
                    <path d="M32 23v10.5a2.5 2.5 0 0 1-2.5 2.5H28" />
                    <path d="M23 41.5a11 11 0 0 0 18 0" />
                  </g>
                </svg>
              ) : (
                <svg className="faceid-svg faceid-svg--done" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle className="fid-ring" cx="32" cy="32" r="22" />
                  <path className="fid-check" d="M21 33l7.5 7.5L43 24.5" />
                </svg>
              )}
            </div>
            <p className="faceid-label">Face ID</p>
          </div>
        </div>
      )}
    </section>
  );
}
