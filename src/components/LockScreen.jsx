import { useState, useEffect, useRef, useCallback } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";
import { haptic } from "../utils/haptics.js";

const FACEID_KEY = "tunduk_faceid_enabled";

function isFaceIdEnabled() {
  try {
    return localStorage.getItem(FACEID_KEY) !== "0";
  } catch {
    return true;
  }
}

// LockScreen — чистый экран входа Тундука + Dynamic Island Face ID.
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
    if (!isFaceIdEnabled()) {
      setNotice("Face ID отключён в настройках Профиля");
      return;
    }
    clearFaceTimers();
    haptic(10);
    setFaceState("scanning");
    const t1 = setTimeout(() => {
      haptic([12, 30, 16]);
      setFaceState("success");
    }, 850);
    const t2 = setTimeout(() => setFaceState("closing"), 1280);
    const t3 = setTimeout(() => {
      setFaceState("idle");
      pin.unlock();
    }, 1500);
    timers.current.push(t1, t2, t3);
  }, [pin]);

  const cancelFaceId = () => {
    clearFaceTimers();
    setFaceState("idle");
  };

  // При открытии PWA сразу запускаем Dynamic Island Face ID (если не вышли вручную)
  useEffect(() => {
    if (pin.manualLock || !isFaceIdEnabled()) return;
    const t = setTimeout(() => startFaceId(), 160);
    return () => {
      clearTimeout(t);
      clearFaceTimers();
    };
  }, [pin.manualLock, startFaceId]);

  const onRestore = () => setNotice(`Демо ПИН-код: ${hint}`);
  const filledDots = faceState === "success" || faceState === "closing"
    ? pin.pinLength
    : pin.entered.length;

  return (
    <section className="lock">
      <h1 className="lock__title">Введите ПИН-код</h1>

      <PinDots
        length={pin.pinLength}
        filled={filledDots}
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
          className="faceid-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Face ID"
          onClick={cancelFaceId}
        >
          <div
            className={`faceid-island faceid-island--${faceState}`}
            onClick={(e) => e.stopPropagation()}
          >
            {faceState === "scanning" ? (
              <div className="fid-orb" aria-hidden="true">
                <span className="fid-orb__ring fid-orb__ring--1" />
                <span className="fid-orb__ring fid-orb__ring--2" />
                <span className="fid-orb__ring fid-orb__ring--3" />
              </div>
            ) : (
              <svg className="fid-island-check" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
                <circle className="fid-ring" cx="32" cy="32" r="22" />
                <path className="fid-check" d="M21 33l7.5 7.5L43 24.5" />
              </svg>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
