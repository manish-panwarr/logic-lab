
function Input({
  label,
  error,
  id,
  className = "",
  ...props
}) {
  const inputId = id ?? props.name;

  return (
    <div className="min-w-0">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error && inputId
            ? `${inputId}-error`
            : undefined
        }
        className={[
          "w-full rounded-xl border bg-white",
          "px-3.5 py-2.5 text-sm text-slate-800",
          "placeholder:text-slate-400 transition",
          "focus:border-blue-500 focus:outline-none",
          error
            ? "border-red-300"
            : "border-slate-200",
          className,
        ].join(" ")}
        {...props}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="mt-1 text-xs text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
