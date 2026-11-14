
function Select({
  label,
  id,
  options,
  className = "",
  ...props
}) {
  const selectId = id ?? props.name;

  return (
    <div className="min-w-0">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        className={[
          "w-full rounded-xl border border-slate-200",
          "bg-white px-3 py-2.5 text-sm text-slate-700",
          "focus:border-blue-500 focus:outline-none",
          className,
        ].join(" ")}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
