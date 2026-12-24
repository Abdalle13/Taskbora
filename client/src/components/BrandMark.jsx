export function TaskboraLogo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: "block",
        flexShrink: 0,
        borderRadius: `${Math.round(size * 0.24)}px`,
      }}
      aria-label="Taskbora Logo"
    >
      {/* Solid architectural cobalt background */}
      <rect width="64" height="64" rx="15" fill="#1D4ED8" />
      {/* Top task bar */}
      <rect x="14" y="16" width="24" height="7" rx="3.5" fill="#93C5FD" />
      {/* Middle task bar */}
      <rect x="14" y="28" width="16" height="7" rx="3.5" fill="#FFFFFF" />
      {/* Bottom task bar */}
      <rect x="14" y="40" width="12" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.7" />
      {/* Crisp completion checkmark */}
      <path
        d="M32 38L39.5 45.5L52 29"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BrandMark({ compact = false }) {
  const logoSize = compact ? 28 : 34;
  return (
    <div
      className="brand-mark"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? "0.55rem" : "0.75rem",
        userSelect: "none",
      }}
    >
      <TaskboraLogo size={logoSize} />
      <div style={{ lineHeight: 1.15 }}>
        <span
          style={{
            fontWeight: 800,
            fontSize: compact ? "1.08rem" : "1.28rem",
            letterSpacing: "-0.035em",
            color: "var(--ink)",
            display: "inline-block",
          }}
        >
          Taskbora
        </span>
      </div>
    </div>
  );
}
