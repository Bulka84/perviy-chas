import { Battery, Signal, Wifi } from 'lucide-react';

export default function PhoneFrame({ children, label }) {
  return (
    <div className="flex flex-col items-center">
      {label && (
        <h3 className="font-display text-2xl font-semibold text-[#1C1C1A] mb-6">{label}</h3>
      )}
      <div className="transform scale-[0.82] sm:scale-90 lg:scale-100 origin-top">
        <div className="phone-frame shadow-2xl flex flex-col bg-white">
          {/* Status bar */}
          <div className="flex items-center justify-between px-7 pt-3 pb-1 bg-white flex-shrink-0">
            <span className="font-body text-xs font-semibold text-[#1C1C1A]">9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal size={12} className="text-[#1C1C1A]" />
              <Wifi size={12} className="text-[#1C1C1A]" />
              <Battery size={12} className="text-[#1C1C1A]" />
            </div>
          </div>
          {/* Screen */}
          <div className="flex-1 overflow-hidden relative">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
