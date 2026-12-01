import { useState } from "react";
import { Star, Video } from "lucide-react";
import StatusBadge from "./StatusBadge";
import LocationBar from "./LocationBar";
import AppointmentSlot from "./AppointmentSlot";

export default function DoctorCard({ doctor }) {
  // React का सबसे जरूरी फीचर: useState (ताकि यूजर स्लॉट चुन सके)
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  const handleLocationClick = () => {
    alert(`Opening map for: ${doctor.location}`);
  };

  return (
    <div className="w-full max-w-[420px] bg-white rounded-[28px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
      {/* Top Section: Image + Details */}
      <div className="flex gap-4 items-start">
        <div className="w-28 h-32 rounded-2xl bg-[#EEF2F6] overflow-hidden flex-shrink-0">
          <img
            src={doctor.imageUrl}
            alt={doctor.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col items-start">
          <StatusBadge isOnline={doctor.isOnline} />

          <h2 className="text-lg font-bold text-gray-900 mt-2 leading-tight">
            {doctor.name}
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">{doctor.specialty}</p>

          {/* Rating & Distance */}
          <div className="flex items-center gap-1.5 mt-2.5 text-sm">
            <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-semibold text-[#F59E0B]">{doctor.rating}</span>
            <span className="text-gray-500">({doctor.reviewsCount})</span>
            <span className="text-gray-400 mx-0.5">•</span>
            <span className="text-gray-500">{doctor.distance}</span>
          </div>

          {/* Video Visit Badge */}
          {doctor.hasVideoVisit && (
            <div className="flex items-center gap-1.5 mt-2 text-[#5B7CFA]">
              <Video className="w-4 h-4 fill-[#5B7CFA]" />
              <span className="text-xs font-medium">Provide video visit</span>
            </div>
          )}
        </div>
      </div>

      {/* Middle Section: Address */}
      <div className="mt-5">
        <LocationBar
          address={doctor.location}
          onNavigate={handleLocationClick}
        />
      </div>

      {/* Bottom Section: 4 Date Slots Grid */}
      <div className="grid grid-cols-4 gap-2.5 mt-4">
        {doctor.slots.map((slot) => (
          <AppointmentSlot
            key={slot.id}
            date={slot.date}
            appts={slot.appts}
            isSelected={selectedSlotId === slot.id}
            onSelect={() => setSelectedSlotId(slot.id)}
          />
        ))}
      </div>
    </div>
  );
}