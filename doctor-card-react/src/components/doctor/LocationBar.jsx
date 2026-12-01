import { ArrowRight } from "lucide-react";

export default function LocationBar({ address, onNavigate }) {
  return (
    <div className="flex items-center justify-between bg-[#F6F7F9] px-4 py-3 rounded-2xl">
      <div className="flex items-center gap-3 overflow-hidden">
        {/* Custom Target/Pin Icon जैसा UI में दिख रहा है */}
        <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-gray-800 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
        </div>
        <p className="text-sm font-medium text-gray-800 truncate">
          {address}
        </p>
      </div>

      <button
        onClick={onNavigate}
        aria-label="Open map location"
        className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-100 transition active:scale-95"
      >
        <ArrowRight className="w-4 h-4 text-gray-700" />
      </button>
    </div>
  );
}