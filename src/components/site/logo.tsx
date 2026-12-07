export function Mark({ size = 36, mono = false }: { size?: number; mono?: boolean }) {
  const c = mono ? ["#fff", "#fff", "#fff"] : ["#ec2fa0", "#00bdff", "#85c902"];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M5 17 L24 5" stroke={c[0]} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M7 28 L33 12" stroke={c[1]} strokeWidth="7.5" strokeLinecap="round" />
      <path d="M17 35 L35 24" stroke={c[2]} strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ size = 36, text = 26 }: { size?: number; text?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-display font-bold text-ink" style={{ fontSize: text }}>
      <Mark size={size} />
      ManagerMuse
    </span>
  );
}
