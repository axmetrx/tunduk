import { useEffect, useRef } from "react";

// QrSheet — Түндүктөгүдөй: QR тегеректи өйдө сүйрөп чоңойтуу.
// Кыймыл RAF + CSS өзгөрмө --qr-p (0 жабык, 1 ачык).

const RANGE = 340;
const OPEN_AT = 0.38;
const FLING = 0.55;
const SPRING_K = 0.085;
const SPRING_DAMP = 0.18;
const REST = 0.002;

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

export default function QrSheet({ caption, hideCaption, otp, otpLabel }) {
  const sheetRef = useRef(null);
  const st = useRef({
    p: 0,
    v: 0,
    target: 0,
    dragging: false,
    startY: 0,
    startP: 0,
    lastY: 0,
    lastT: 0,
    vel: 0,
    raf: 0,
    pointerId: null,
  });

  const page = () => sheetRef.current?.closest(".page");

  const apply = (p) => {
    const el = sheetRef.current;
    if (!el) return;
    el.style.setProperty("--qr-p", p.toFixed(4));
    page()?.style.setProperty("--qr-p", p.toFixed(4));
    el.classList.toggle("qrsheet--open", p > 0.92);
    el.classList.toggle("qrsheet--hint", p < 0.02 && !st.current.dragging);
    page()?.classList.toggle("page--qr", p > 0.04);
  };

  const tick = () => {
    const s = st.current;
    s.raf = requestAnimationFrame(tick);
    if (s.dragging) return;

    s.v += (s.target - s.p) * SPRING_K;
    s.v *= 1 - SPRING_DAMP;
    s.p += s.v;

    if (s.p < 0 || s.p > 1) {
      s.p = clamp(s.p, 0, 1);
      s.v *= -0.18;
    }

    apply(s.p);

    if (Math.abs(s.v) < REST && Math.abs(s.target - s.p) < REST) {
      s.p = s.target;
      s.v = 0;
      apply(s.p);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
  };

  const ensureTick = () => {
    if (!st.current.raf) st.current.raf = requestAnimationFrame(tick);
  };

  const onDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    const s = st.current;
    s.dragging = true;
    s.v = 0;
    s.pointerId = e.pointerId;
    s.startY = e.clientY;
    s.lastY = e.clientY;
    s.lastT = e.timeStamp;
    s.startP = s.p;
    s.vel = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    apply(s.p);
  };

  const onMove = (e) => {
    const s = st.current;
    if (!s.dragging || (s.pointerId != null && e.pointerId !== s.pointerId)) return;
    e.preventDefault();
    const dy = e.clientY - s.startY;
    const dt = e.timeStamp - s.lastT || 16;
    s.vel = (e.clientY - s.lastY) / dt;
    s.lastY = e.clientY;
    s.lastT = e.timeStamp;
    s.p = clamp(s.startP - dy / RANGE, 0, 1);
    apply(s.p);
  };

  const onUp = (e) => {
    const s = st.current;
    if (!s.dragging) return;
    if (s.pointerId != null && e.pointerId !== s.pointerId) return;
    s.dragging = false;
    s.pointerId = null;

    const flungOpen = s.vel < -FLING;
    const flungShut = s.vel > FLING;
    if (flungOpen) s.target = 1;
    else if (flungShut) s.target = 0;
    else s.target = s.p > OPEN_AT ? 1 : 0;

    s.v = clamp(-s.vel * 8, -0.18, 0.18);
    ensureTick();
  };

  useEffect(() => {
    apply(0);
    return () => {
      cancelAnimationFrame(st.current.raf);
      page()?.style.removeProperty("--qr-p");
      page()?.classList.remove("page--qr");
    };
  }, []);

  return (
    <div
      className="qrsheet qrsheet--hint"
      ref={sheetRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div className="qrsheet__grab" aria-hidden="true" />

      <div className="qrsheet__notch">
        <div className="qrcircle" style={{ overflow: "hidden" }}>
          <img
            src="/qr-badge.jpg"
            alt="QR-код"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: "scale(1.42)",
              display: "block",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      <p className="qrcap">{caption}</p>
      <p className="qrcap qrcap--hide">{hideCaption}</p>

      <div className="qrsheet__otp">
        <span className="qrsheet__otp-label">{otpLabel}</span>
        <span className="qrsheet__otp-code">{otp}</span>
      </div>
    </div>
  );
}
