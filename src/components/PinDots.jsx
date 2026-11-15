// PinDots — пароль канча сан киргенин чекиттер менен көрсөтөт.
// length — канча чекит, filled — канчасы толгон, error — ката анимациясы.
export default function PinDots({ length, filled, error }) {
  return (
    <div className={`pin ${error ? "pin--error" : ""}`.trim()} aria-label="Пароль">
      {Array.from({ length }).map((_, i) => (
        <span
          key={i}
          className={`pin__dot ${i < filled ? "pin__dot--filled" : ""}`.trim()}
        />
      ))}
    </div>
  );
}
