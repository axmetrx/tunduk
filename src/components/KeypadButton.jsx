// KeypadButton — клавиатуранын бир баскычы (кайра колдонулуучу).
// action=true болсо, боёксуз жардамчы баскыч (C, ⌫).
export default function KeypadButton({ children, onClick, action = false, ...rest }) {
  return (
    <button
      type="button"
      className={`key ${action ? "key--action" : ""}`.trim()}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
