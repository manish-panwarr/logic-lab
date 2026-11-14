
const VARIANTS = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",

  secondary:
    "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",

  danger:
    "text-red-600 hover:bg-red-50",

  ghost:
    "text-slate-500 hover:bg-slate-100 hover:text-slate-800",
};

const SIZES = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-sm",
};

function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...props
}) {
  const variantClasses =
    VARIANTS[variant] ?? VARIANTS.primary;

  const sizeClasses =
    SIZES[size] ?? SIZES.md;

  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center gap-2",
        "rounded-xl font-semibold transition-colors duration-150",
        "disabled:cursor-not-allowed disabled:opacity-60",
        variantClasses,
        sizeClasses,
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
