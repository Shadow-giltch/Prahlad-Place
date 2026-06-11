import React, { useState, useEffect } from 'react';

interface BookingBarProps {
  onSearch: (checkIn: string, checkOut: string, guests: number) => void;
  onOpenQuickBook: (checkIn: string, checkOut: string, guests: number) => void;
}

export default function BookingBar({ onSearch, onOpenQuickBook }: BookingBarProps) {
  // Helpers to get dates
  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getTomorrow = (dateStr: string) => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + 1);
    return formatDate(d);
  };

  const today = formatDate(new Date());
  const tomorrow = getTomorrow(today);

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [nightsCount, setNightsCount] = useState(1);

  // Re-calculate nights when dates change
  useEffect(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    if (!isNaN(d1.getTime()) && !isNaN(d2.getTime())) {
      const diffTime = d2.getTime() - d1.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNightsCount(diffDays > 0 ? diffDays : 1);
    }
  }, [checkIn, checkOut]);

  const handleCheckInChange = (e: string) => {
    setCheckIn(e);
    // If checkout is on or before checkin, adjust checkout to day after checkin
    if (new Date(checkOut) <= new Date(e)) {
      setCheckOut(getTomorrow(e));
    }
  };

  const generateWhatsAppLink = () => {
    const baseText = `Namaste Prahlad Palace Gwalior! 🏰\n\nI am planning a luxury heritage stay and would like to enquire about room availability:\n\n📅 Check-in: ${checkIn}\n📅 Check-out: ${checkOut}\n🌙 Duration: ${nightsCount} Night(s)\n👥 Guests: ${guests} Guest(s)\n\nCould you please let me know the availability and best tariffs? Thank you!`;
    return `https://wa.me/917024125333?text=${encodeURIComponent(baseText)}`;
  };

  const triggerLiveReserve = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenQuickBook(checkIn, checkOut, guests);
  };

  return (
    <section id="booking-fields" className="relative z-30 -mt-16 px-4 md:px-8 max-w-5xl mx-auto">
      <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-2xl transition-all border border-[#ffe08e]/30 hover:border-[#ffe08e]/50 text-white">
        <form onSubmit={triggerLiveReserve} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          
          {/* Check-in */}
          <div className="space-y-2 md:col-span-3">
            <label className="text-[10px] tracking-widest text-[#ffe08e] font-sans uppercase font-semibold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">calendar_month</span> Check-in Date
            </label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full bg-[#040c3d]/45 border border-[#ffe08e]/30 text-white rounded-xl px-4 py-3 text-sm focus:border-[#ffe08e] focus:ring-1 focus:ring-[#ffe08e] outline-none transition-all cursor-pointer"
            />
          </div>

          {/* Check-out */}
          <div className="space-y-2 md:col-span-3">
            <label className="text-[10px] tracking-widest text-[#ffe08e] font-sans uppercase font-semibold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">event_busy</span> Check-out Date
            </label>
            <input
              type="date"
              min={getTomorrow(checkIn)}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-[#040c3d]/45 border border-[#ffe08e]/30 text-white rounded-xl px-4 py-3 text-sm focus:border-[#ffe08e] focus:ring-1 focus:ring-[#ffe08e] outline-none transition-all cursor-pointer"
            />
          </div>

          {/* Guests dropdown */}
          <div className="space-y-2 md:col-span-3">
            <label className="text-[10px] tracking-widest text-[#ffe08e] font-sans uppercase font-semibold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">groups</span> Count of Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-[#040c3d]/90 border border-[#ffe08e]/30 text-white rounded-xl px-4 py-3 text-sm focus:border-[#ffe08e] outline-none transition-all cursor-pointer appearance-none"
            >
              <option value="1" className="bg-[#040c3d] text-white">1 Guest</option>
              <option value="2" className="bg-[#040c3d] text-white">2 Guests</option>
              <option value="3" className="bg-[#040c3d] text-white">3 Guests</option>
              <option value="4" className="bg-[#040c3d] text-white">4 Guests</option>
              <option value="5" className="bg-[#040c3d] text-white">5+ Guests (Suite / Banquet)</option>
            </select>
          </div>

          {/* Search Trigger */}
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full bg-[#003580] hover:bg-[#002863] text-white py-3.5 px-4 rounded-xl font-bold text-center text-xs tracking-wider uppercase transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">event_available</span>
              Quick Reserve App
            </button>
          </div>
        </form>

        {/* Outer Quick Direct links */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white/70 text-xs font-sans">
            🌙 Selected Duration: <strong className="text-[#ffe08e]">{nightsCount} night(s)</strong> stay at Gwalior
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 w-full sm:w-auto">
            <a
              href="https://www.booking.com/hotel/in/prahlad-inn.en-gb.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-900/40 hover:bg-slate-900/70 border border-white/10 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
            >
              Booking.com Live Portal
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
            
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#25D366] hover:bg-[#20b355] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
            >
              <span className="material-symbols-outlined text-sm fill">chat</span>
              WhatsApp Concierge
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
