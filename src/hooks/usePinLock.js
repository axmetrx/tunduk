import { useState, useEffect, useCallback } from "react";
import { haptic } from "../utils/haptics.js";

// ============================================================
//  usePinLock — экран-замактын бүт логикасы бир жерде.
//  Компоненттер бул хукту гана чакырат, ичин билүүнүн кереги жок.
//
//  ⚠️ Бул окуу үчүн: пароль браузерде гана текшерилет жана
//  эч жакка жөнөтүлбөйт. Бул чыныгы коргоо ЭМЕС.
// ============================================================

const SESSION_KEY = "demo_unlocked";

export default function usePinLock(password) {
  const pinLength = password.length;

  // Мурда кирген беле? (браузер жабылганча эстейт)
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  const [entered, setEntered] = useState(""); // киргизилген сандар
  const [error, setError] = useState(false); // ката болдубу
  const [manualLock, setManualLock] = useState(false); // кол менен чыкканда кайра авто-кирбесин

  // Ачуу (туура пароль)
  const unlock = useCallback(() => {
    haptic(14);
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
    setUnlocked(true);
    setManualLock(false);
    setEntered("");
    setError(false);
  }, []);

  // Чыгуу (кайра паролго)
  const lock = useCallback(() => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
    setUnlocked(false);
    setManualLock(true);
    setEntered("");
    setError(false);
  }, []);

  // Сан кошуу
  const addDigit = useCallback((digit) => {
    haptic(8);
    setError(false);
    setEntered((prev) => (prev.length >= pinLength ? prev : prev + digit));
  }, [pinLength]);

  // Акыркы санды өчүрүү
  const removeDigit = useCallback(() => {
    setEntered((prev) => prev.slice(0, -1));
  }, []);

  // Баарын тазалоо
  const clear = useCallback(() => {
    setEntered("");
    setError(false);
  }, []);

  // Пароль толук киргизилгенде текшеребиз
  useEffect(() => {
    if (entered.length !== pinLength) return;

    const timer = setTimeout(() => {
      if (entered === password) {
        unlock();
      } else {
        haptic([24, 45, 24]);
        setError(true);
        setTimeout(() => {
          setError(false);
          setEntered("");
        }, 400);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [entered, pinLength, password, unlock]);

  // Компьютердин клавиатурасынан да терүүгө болот
  useEffect(() => {
    if (unlocked) return;
    const onKey = (e) => {
      if (e.key >= "0" && e.key <= "9") addDigit(e.key);
      else if (e.key === "Backspace") removeDigit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlocked, addDigit, removeDigit]);

  return {
    unlocked,
    manualLock,
    entered,
    error,
    pinLength,
    addDigit,
    removeDigit,
    clear,
    lock,
    unlock,
  };
}
