export default function StatusBadge({isOnline}){
    return(
        <div className="inline-flex items-center gap-2 bg-[#F4F5F7] px-3 py-1 rounded-full">
            <span 
            className={`w-2.5 h-2.5 rounded-full ${isOnline ? "bg-[#38C976]" : "bg-gray-400"}`}
            />
            <span className="text-xs font-medium text-gray-800">
                {isOnline ? "Online" : "Offline"}
            </span>
        </div>
    );
}