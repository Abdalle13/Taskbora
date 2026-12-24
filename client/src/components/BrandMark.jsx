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
        borderRadius: `${Math.round(size * 0.22)}px`,
      }}
      aria-label="Taskbora Logo"
    >
      {/* Solid deep cobalt canvas */}
      <rect width="64" height="64" rx="14" fill="#1D4ED8" />
      {/* Chamfered architectural crossbar */}
      <path d="M14 16H50L45 25H14V16Z" fill="#FFFFFF" />
      {/* Vertical stem with clean geometric step */}
      <path d="M27 25H37V49L27 45V25Z" fill="#FFFFFF" />
      {/* Subtle Swiss accent notch on crossbar */}
      <path d="M14 25H27V29H18L14 25Z" fill="#93C5FD" />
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
