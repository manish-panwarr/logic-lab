export default function AppointmentSlot({ date, appts, isSelected, onSelect }) {
  const isDisabled = appts === 0;

  return (
    <button
      disabled={isDisabled}
      onClick={onSelect}
      className={`flex flex-col items-center justify-center py-3 px-2 rounded-2xl border transition-all duration-200 ${
        isDisabled
          ? "bg-[#F3F4F6] border-transparent cursor-not-allowed opacity-75"
          : isSelected
          ? "bg-blue-50 border-blue-600 shadow-sm"
          : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm cursor-pointer"
      }`}
    >
      <span className="text-xs font-medium text-gray-500 mb-1">{date}</span>
      <span
        className={`text-sm font-bold ${
          isDisabled ? "text-gray-600" : "text-gray-900"
        }`}
      >
        {appts} appts
      </span>
    </button>
  );
}