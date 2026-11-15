// LockLogo — замактын логотиби (кулпу).
export default function LockLogo() {
  return (
    <div className="lock__logo" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="48" height="48">
        <rect x="4" y="4" width="40" height="40" rx="12" fill="#2563eb" />
        <path d="M16 22v-2a8 8 0 0 1 16 0v2" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="22" width="20" height="16" rx="4" fill="#fff" />
        <circle cx="24" cy="29" r="2.4" fill="#2563eb" />
        <rect x="22.8" y="30.5" width="2.4" height="5" rx="1.2" fill="#2563eb" />
      </svg>
    </div>
  );
}
