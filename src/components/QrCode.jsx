import { useMemo } from "react";
import qrcode from "qrcode-generator";

// QrCode — dot-matrix QR code with rounded finder frames and a dotted globe grid emblem.
export default function QrCode({
  value = "https://axmet.vercel.app",
  size = 120,
  color = "#fff",
  background = "none",
  quiet = 1,
}) {
  const { dots, globeDots, globePaths, count, finders } = useMemo(() => {
    const qr = qrcode(0, "H");
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();

    const center = n / 2;
    const clearR = n * 0.21;

    const inFinder = (r, c) =>
      (r < 7 && c < 7) ||
      (r < 7 && c >= n - 7) ||
      (r >= n - 7 && c < 7);

    const dataDots = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!qr.isDark(r, c) || inFinder(r, c)) continue;
        const dx = c + 0.5 - center;
        const dy = r + 0.5 - center;
        if (Math.hypot(dx, dy) < clearR) continue;
        dataDots.push({ cx: c + quiet + 0.5, cy: r + quiet + 0.5 });
      }
    }

    const finderBoxes = [
      { x: quiet, y: quiet },
      { x: quiet + n - 7, y: quiet },
      { x: quiet, y: quiet + n - 7 },
    ];

    // 3D-projected dotted globe grid with thin connecting arcs and outer dotted protrusions
    const globeR = n * 0.175;
    const gcx = center + quiet;
    const gcy = center + quiet;
    const tiltX = 0.26;
    const tiltZ = -0.22;
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    const cosZ = Math.cos(tiltZ);
    const sinZ = Math.sin(tiltZ);

    const project = (latDeg, lonDeg, scale = 1) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180;
      const x0 = Math.cos(lat) * Math.sin(lon);
      const y0 = -Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);

      const y1 = y0 * cosX - z0 * sinX;
      const z1 = y0 * sinX + z0 * cosX;
      const x2 = x0 * cosZ - y1 * sinZ;
      const y2 = x0 * sinZ + y1 * cosZ;

      if (z1 <= 0.04) return null;
      return {
        cx: gcx + x2 * globeR * scale,
        cy: gcy + y2 * globeR * scale,
      };
    };

    const gDots = [];
    const gPaths = [];
    const seen = new Set();
    const pushGlobeDot = (pt) => {
      if (!pt) return;
      const key = `${Math.round(pt.cx * 5)}_${Math.round(pt.cy * 5)}`;
      if (seen.has(key)) return;
      seen.add(key);
      gDots.push(pt);
    };

    const buildArc = (pts) => {
      if (pts.length < 2) return;
      let d = `M${pts[0].cx.toFixed(2)} ${pts[0].cy.toFixed(2)}`;
      for (let i = 1; i < pts.length; i++) {
        d += `L${pts[i].cx.toFixed(2)} ${pts[i].cy.toFixed(2)}`;
      }
      gPaths.push(d);
    };

    for (const lat of [-54, -27, 0, 27, 54]) {
      const arcPts = [];
      for (let lon = -90; lon <= 90; lon += 15) {
        const pt = project(lat, lon);
        if (pt) {
          arcPts.push(pt);
          pushGlobeDot(pt);
        }
      }
      buildArc(arcPts);
    }

    for (const lon of [-60, -30, 0, 30, 60]) {
      const arcPts = [];
      for (let lat = -75; lat <= 75; lat += 15) {
        const pt = project(lat, lon);
        if (pt) {
          arcPts.push(pt);
          pushGlobeDot(pt);
        }
      }
      buildArc(arcPts);
    }

    // Tiny dotted protrusions along the outer edge
    for (let angle = 0; angle < 360; angle += 30) {
      const rad = (angle * Math.PI) / 180;
      const rOuter = globeR * 1.1;
      gDots.push({
        cx: gcx + Math.cos(rad) * rOuter,
        cy: gcy + Math.sin(rad) * rOuter,
      });
    }

    return {
      dots: dataDots,
      globeDots: gDots,
      globePaths: gPaths,
      count: n,
      finders: finderBoxes,
    };
  }, [value, quiet]);

  const total = count + quiet * 2;
  const dotR = 0.41;
  const globeDotR = Math.max(0.24, count * 0.0085);
  const strokeW = Math.max(0.14, count * 0.005);

  return (
    <svg
      className="qr"
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label="QR-код"
    >
      {background !== "none" && <rect width={total} height={total} fill={background} />}

      {/* 3 finder patterns: thick rounded outer frame + rounded inner square */}
      {finders.map((f, i) => (
        <g key={i}>
          <rect
            x={f.x + 0.5}
            y={f.y + 0.5}
            width={6}
            height={6}
            rx={1.35}
            ry={1.35}
            fill="none"
            stroke={color}
            strokeWidth={1}
          />
          <rect
            x={f.x + 2}
            y={f.y + 2}
            width={3}
            height={3}
            rx={0.85}
            ry={0.85}
            fill={color}
          />
        </g>
      ))}

      {/* Circular data dots */}
      <g fill={color}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={dotR} />
        ))}
      </g>

      {/* Pure white dotted globe grid emblem with thin connecting segments */}
      <g fill="none" stroke={color} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round">
        {globePaths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g fill={color}>
        {globeDots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={globeDotR} />
        ))}
      </g>
    </svg>
  );
}
