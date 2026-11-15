import { useState, useRef, Children } from "react";

// SwipeCards — карталарды стопка кылып көрсөтөт.
// Манжа/чычкан менен тартканда үстүңкү карта артынан ээрчийт,
// 60px тан ашык тартсаң — карталар орун алмашат.
const THRESHOLD = 60; // ушунча пиксельден ашса, алмашат
const AXIS_LOCK = 8; // ушунча пиксельден кийин багыт (x же y) бекитилет

export default function SwipeCards({ children }) {
  const cards = Children.toArray(children);
  const count = cards.length;

  const [active, setActive] = useState(0); // кайсы карта үстүндө
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // тартылган аралык
  const [dragging, setDragging] = useState(false); // азыр тартып жатабы
  const start = useRef(null); // баштапкы чекит
  const axis = useRef(null); // "x" же "y" — кайсы багытта жылып жатат

  const onPointerDown = (e) => {
    start.current = { x: e.clientX, y: e.clientY };
    axis.current = null;
    setDragging(true);
    // манжа карточкадан чыгып кетсе да кыймыл уланат
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;

    // Багытты бир жолу тандайбыз: туурасынан (x) же тикесинен (y).
    // Андан кийин карта ошол түз сызык боюнча гана жылат.
    if (!axis.current) {
      if (Math.hypot(dx, dy) < AXIS_LOCK) return; // али эрте
      axis.current = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    setOffset(axis.current === "x" ? { x: dx, y: 0 } : { x: 0, y: dy });
  };

  const onPointerUp = () => {
    if (!start.current) return;
    const dist = Math.hypot(offset.x, offset.y);
    start.current = null;
    axis.current = null;
    setDragging(false); // эми анимация менен жылсын
    if (dist > THRESHOLD) {
      setActive((a) => (a + 1) % count); // кийинки картага алмаштыр
    }
    setOffset({ x: 0, y: 0 }); // ордуна кайтар
  };

  // Тартуунун канча аткарылганы (0..1)
  const progress = Math.min(Math.hypot(offset.x, offset.y) / THRESHOLD, 1);
  const transition = dragging
    ? "none"
    : "transform 0.35s ease, opacity 0.35s ease";

  // Ар бир картанын стили
  const styleFor = (i) => {
    if (i === active) {
      // Үстүңкү карта — манжаны ээрчийт
      return {
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.x * 0.02}deg)`,
        transition,
        zIndex: 2,
      };
    }
    // Астыңкы карта — тарткан сайын алдыга чыгат
    return {
      transform: `translateY(${12 * (1 - progress)}px) scale(${0.95 + 0.05 * progress})`,
      opacity: 0.5 + 0.5 * progress,
      transition,
      zIndex: 1,
    };
  };

  return (
    <div className="swiper">
      <div
        className="swiper__stack"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            className={`swipecard ${i === active ? "is-active" : "is-behind"}`}
            style={styleFor(i)}
          >
            {card}
          </div>
        ))}
      </div>

      {/* Чекиттер (кайсы карта экенин көрсөтөт) */}
      <div className="dots">
        {cards.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === active ? "dot--active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
