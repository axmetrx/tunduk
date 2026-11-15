// QrCode — демо QR код (чыныгы маалымат эмес, жөн гана көрүнүшү үчүн).
// 21x21 чакмактан турат: 3 бурчта "көз" белгилери + псевдо үлгү.
export default function QrCode({ size = 120, color = "#0b1324" }) {
  const N = 21;
  const cell = size / N;
  const cells = [];

  // Чакмак "көз" (finder) аймагындабы?
  const inFinder = (r, c) => {
    const box = (br, bc) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
    return box(0, 0) || box(0, N - 7) || box(N - 7, 0);
  };

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      let on;
      if (inFinder(r, c)) {
        // "Көз" белгиси: сырткы алкак + ортодогу чарчы
        const rr = r < 7 ? r : r - (N - 7);
        const cc = c < 7 ? c : c - (N - 7);
        const ring = rr === 0 || rr === 6 || cc === 0 || cc === 6;
        const center = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4;
        on = ring || center;
      } else {
        on = (r * 7 + c * 5) % 3 === 0; // туруктуу псевдо үлгү
      }
      if (on) {
        cells.push(
          <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} />
        );
      }
    }
  }

  return (
    <svg
      className="qr"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill={color}
      role="img"
      aria-label="QR код (демо)"
    >
      {cells}
    </svg>
  );
}
