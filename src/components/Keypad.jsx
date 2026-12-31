import KeypadButton from "./KeypadButton.jsx";

// Keypad — тегерек баскычтуу сандар клавиатурасы.
// Төмөнкү катар: манжа изи · 0 · өчүрүү.
const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function Keypad({ onDigit, onDelete, onBio }) {
  return (
    <div className="keypad">
      {DIGITS.map((d) => (
        <KeypadButton key={d} onClick={() => onDigit(d)}>
          {d}
        </KeypadButton>
      ))}

      <KeypadButton action onClick={onBio} aria-label="Вход по Face ID">
        <FaceIdIcon />
      </KeypadButton>

      <KeypadButton onClick={() => onDigit("0")}>0</KeypadButton>

      <KeypadButton action onClick={onDelete} aria-label="Стереть">
        <BackspaceIcon />
      </KeypadButton>
    </div>
  );
}

// Face ID иконка
function FaceIdIcon() {
  return (
    <svg className="key__icon key__icon--fp" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8V6a2 2 0 0 1 2-2h2" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
      <path d="M9 9v1.5" />
      <path d="M15 9v1.5" />
      <path d="M12 9v3.5a1 1 0 0 1-1 1h-.5" />
      <path d="M9 16a4 4 0 0 0 6 0" />
    </svg>
  );
}

// Боёлгон өчүрүү белгиси (ичинде X)
function BackspaceIcon() {
  return (
    <svg className="key__icon key__icon--del" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 5H20a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H8.5L2.5 12z"
        fill="currentColor" />
      <path d="M11.5 9.2l5.6 5.6M17.1 9.2l-5.6 5.6"
        stroke="#121a2b" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
