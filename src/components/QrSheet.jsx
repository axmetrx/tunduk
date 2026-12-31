import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

// QrSheet — Түндүктөгүдөй: QR тегеректи өйдө сүйрөп чоңойтуу + живой временный код (OTP) с таймером.
const RANGE = 340;
const OPEN_AT = 0.38;
const FLING = 0.55;
const SPRING_K = 0.085;
const SPRING_DAMP = 0.18;
const REST = 0.002;
const OTP_TTL = 60;

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function generateOtp() {
  const n = Math.floor(100000 + Math.random() * 900000);
  const s = String(n);
  return `${s.slice(0, 3)} ${s.slice(3)}`;
}

export default function QrSheet({ caption, hideCaption, otpLabel = "Временный код доступа" }) {
  const sheetRef = useRef(null);
  const [otp, setOtp] = useState(generateOtp);
  const [seconds, setSeconds] = useState(OTP_TTL);
  const [copied, setCopied] = useState(false);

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

  // Живой 60-секундный таймер временного кода
  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setOtp(generateOtp());
          return OTP_TTL;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const copyOtp = (e) => {
    e.stopPropagation();
    const raw = otp.replace(/\s+/g, "");
    navigator.clipboard?.writeText(raw).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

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

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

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
        <button
          type="button"
          className="qrsheet__otp-btn"
          onClick={copyOtp}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <span className="qrsheet__otp-code">{otp}</span>
          <Icon name={copied ? "check" : "copy"} className="ico--sm" />
        </button>
        <div className="qrsheet__timer-bar">
          <div
            className="qrsheet__timer-fill"
            style={{ width: `${(seconds / OTP_TTL) * 100}%` }}
          />
        </div>
        <span className="qrsheet__otp-timer">
          {copied ? "Код скопирован" : `Обновится через ${mm}:${ss}`}
        </span>
      </div>
    </div>
  );
}
