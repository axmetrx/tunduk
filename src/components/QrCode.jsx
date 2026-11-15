import { useMemo } from "react";
import qrcode from "qrcode-generator";

// QrCode — чыныгы, сканерленүүчү QR-код (ISO 18004 стандарты боюнча).
// value — коддун ичиндеги текст же шилтеме.
// background="none" болсо, фон тунук: QR көк тегеректин үстүндө турат.
export default function QrCode({
  value = "https://axmet.vercel.app",
  size = 120,
  color = "#0b1324",
  background = "none",
  quiet = 1, // QR айланасындагы бош талаа (модуль менен)
}) {
  const { path, count } = useMemo(() => {
    const qr = qrcode(0, "M"); // 0 = версияны автоматтык тандоо, M = 15% каталарды оңдоо
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();

    // Бардык караңгы модулдарды бир <path> ке чогултабыз — тез жана таза
    let d = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) d += `M${c + quiet} ${r + quiet}h1v1h-1z`;
      }
    }
    return { path: d, count: n };
  }, [value, quiet]);

  const total = count + quiet * 2;

  return (
    <svg
      className="qr"
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR-код"
    >
      {background !== "none" && <rect width={total} height={total} fill={background} />}
      <path d={path} fill={color} />
    </svg>
  );
}
