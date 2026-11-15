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

      <KeypadButton action onClick={onBio} aria-label="Вход по отпечатку">
        <FingerprintIcon />
      </KeypadButton>

      <KeypadButton onClick={() => onDigit("0")}>0</KeypadButton>

      <KeypadButton action onClick={onDelete} aria-label="Стереть">
        <BackspaceIcon />
      </KeypadButton>
    </div>
  );
}

// Манжа изи (концентрдик сызыктар)
function FingerprintIcon() {
  return (
    <svg className="key__icon key__icon--fp" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M5.2 6.3A9 9 0 0 1 18.8 6.3" />
      <path d="M3.6 10.2a9.2 9.2 0 0 1 16.8 0" />
      <path d="M6.3 19.4c-1-1.8-1.5-3.8-1.3-5.9a7 7 0 0 1 14 .4c0 .9-.1 1.8-.3 2.7" />
      <path d="M9.2 21.3C7.9 19.6 7.3 17.5 7.6 15.4a4.4 4.4 0 0 1 8.8.4c0 1.8-.3 3.5-.9 5.1" />
      <path d="M12 13.7c-.2 3 .4 5.4 2 7.6" />
      <path d="M18.5 20.2c.3-.7.5-1.4.6-2.1" />
      <path d="M12.7 21.6c-1.3-1.9-1.9-4.1-1.7-6.4" />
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
