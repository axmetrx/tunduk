import { useState, useEffect, useRef, useCallback } from "react";
import PinDots from "./PinDots.jsx";
import Keypad from "./Keypad.jsx";
import { haptic } from "../utils/haptics.js";
import {
  authenticateWithPasskey,
  isPlatformBiometricAvailable,
} from "../utils/webauthn.js";

// LockScreen — премиальный экран входа с чамгарак-стилизованным Face ID (WebAuthn Passkeys + PIN fallback).
export default function LockScreen({ pin, hint }) {
  const [notice, setNotice] = useState("");
  const [bioAvailable, setBioAvailable] = useState(false);
  // idle | scanning | success | error
  const [faceState, setFaceState] = useState("idle");
  const busy = useRef(false);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    isPlatformBiometricAvailable().then(setBioAvailable);
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 3200);
    return () => clearTimeout(t);
  }, [notice]);

  const startFaceId = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    clearTimers();
    haptic(10);
    setFaceState("scanning");

    try {
      const supported = await isPlatformBiometricAvailable();
      if (supported) {
        const res = await authenticateWithPasskey();
        if (res.ok) {
          haptic([12, 30, 16]);
          setFaceState("success");
          const t = setTimeout(() => {
            setFaceState("idle");
            busy.current = false;
            pin.unlock();
          }, 580);
          timers.current.push(t);
          return;
        }
        haptic([24, 40, 24]);
        setFaceState("error");
        const t = setTimeout(() => {
          setFaceState("idle");
          busy.current = false;
          if (res.reason === "cancelled") {
            setNotice("Сканирование отменено — введите ПИН-код");
          }
        }, 1100);
        timers.current.push(t);
        return;
      }

      // Если платформенный WebAuthn недоступен (например, HTTP/десктоп), показываем ошибку и fallback на ПИН
      const t1 = setTimeout(() => {
        haptic([20, 40, 20]);
        setFaceState("error");
        const t2 = setTimeout(() => {
          setFaceState("idle");
          busy.current = false;
          setNotice("Биометрия недоступна в этом браузере — используйте ПИН-код");
        }, 1050);
        timers.current.push(t2);
      }, 650);
      timers.current.push(t1);
    } catch {
      setFaceState("error");
      const t = setTimeout(() => {
        setFaceState("idle");
        busy.current = false;
      }, 1000);
      timers.current.push(t);
    }
  }, [pin]);

  const cancelFaceId = () => {
    clearTimers();
    busy.current = false;
    setFaceState("idle");
  };

  const onRestore = () => setNotice(`Демо ПИН-код: ${hint}`);

  const statusText = {
    scanning: "Сканирование…",
    success: "Доступ открыт",
    error: "Ошибка, попробуйте снова",
  }[faceState];

  return (
    <section className="lock lock--tunduk">
      <div className="lock__tunduk-bg" aria-hidden="true" />

      <h1 className="lock__title">Введите ПИН-код</h1>

      <PinDots
        length={pin.pinLength}
        filled={faceState === "success" ? pin.pinLength : pin.entered.length}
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

      {bioAvailable && (
        <button type="button" className="lock__bio-pill" onClick={startFaceId}>
          Войти по Face ID
        </button>
      )}

      <p className="lock__forgot">Забыли ПИН-код?</p>
      <button type="button" className="lock__restore" onClick={onRestore}>
        Восстановить доступ
      </button>

      {faceState !== "idle" && (
        <div
          className="faceid-backdrop faceid-backdrop--glass"
          role="dialog"
          aria-modal="true"
          aria-label="Вход по Face ID"
          onClick={cancelFaceId}
        >
          <div
            className={`chamgarak-card chamgarak-card--${faceState}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="chamgarak-icon">
              <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                {/* Внешние уголки Face ID */}
                <path className="cg-corners" strokeWidth="2.6" d="M12 24V16a4 4 0 0 1 4-4h8M56 12h8a4 4 0 0 1 4 4v8M68 56v8a4 4 0 0 1-4 4h-8M24 68h-8a4 4 0 0 1-4-4v-8" />
                {/* Обод тогуз + перекрестие чамгарака */}
                <circle className="cg-toguz" cx="40" cy="40" r="22" strokeWidth="2.2" />
                <g className="cg-lattice" strokeWidth="2">
                  <path d="M24 27l32 26M27 24l26 32M56 27L24 53M53 24L27 56" />
                </g>
                {faceState === "success" && (
                  <path className="cg-check" strokeWidth="3.5" d="M28 41l8 8 16-17" />
                )}
              </svg>
            </div>

            <h2 className="chamgarak-title">Вход по Face ID</h2>
            <p className="chamgarak-status">{statusText}</p>

            {faceState === "error" ? (
              <button type="button" className="chamgarak-btn" onClick={startFaceId}>
                Повторить
              </button>
            ) : (
              <button type="button" className="chamgarak-btn" onClick={cancelFaceId}>
                Войти по паролю / PIN
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
