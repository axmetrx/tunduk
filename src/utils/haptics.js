// Тактильный отклик для поддерживаемых мобильных устройств
export function haptic(pattern = 10) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {
    // Игнорируем в браузерах без поддержки
  }
}
