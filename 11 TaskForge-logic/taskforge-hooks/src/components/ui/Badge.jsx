
const TONES = {
  blue: "bg-blue-50 text-blue-700 ring-blue-600/10",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/10",
  red: "bg-red-50 text-red-700 ring-red-600/10",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/10",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/10",
};

function Badge({
  children,
  tone = "slate",
  className = "",
}) {
  const toneClasses =
    TONES[tone] ?? TONES.slate;

  return (
    <span
      className={[
        "inline-flex items-center rounded-full",
        "px-2.5 py-1 text-xs font-medium",
        "ring-1 ring-inset",
        toneClasses,
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export default Badge;
