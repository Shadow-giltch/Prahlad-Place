import React, { useState, useEffect } from 'react';
import { Room, Banquet, Booking } from '../types';

interface BookingsManagerProps {
  activeBookingItem: (Room | Banquet) | null;
  activeBookingType: 'room' | 'banquet' | null;
  confirmedBookings: Booking[];
  onClose: () => void;
  onAddBooking: (booking: Booking) => void;
  onCancelBooking: (id: string) => void;
  initialDates?: { checkIn: string; checkOut: string; guests: number };
}

export default function BookingsManager({
  activeBookingItem,
  activeBookingType,
  confirmedBookings,
  onClose,
  onAddBooking,
  onCancelBooking,
  initialDates
}: BookingsManagerProps) {
  
  // Date states
  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getTomorrowStr = (dateStr: string) => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [checkIn, setCheckIn] = useState(initialDates?.checkIn || getTodayStr());
  const [checkOut, setCheckOut] = useState(initialDates?.checkOut || getTomorrowStr(getTodayStr()));
  const [guestsCount, setGuestsCount] = useState(initialDates?.guests || 2);
  const [nights, setNights] = useState(1);

  // Customer states
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [errorText, setErrorText] = useState('');
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);

  // Calculate nights
  useEffect(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    if (!isNaN(d1.getTime()) && !isNaN(d2.getTime())) {
      const diff = d2.getTime() - d1.getTime();
      const calculatedNights = Math.ceil(diff / (1000 * 60 * 60 * 24));
      setNights(calculatedNights > 0 ? calculatedNights : 1);
    }
  }, [checkIn, checkOut]);

  // Update dates if passed in props change
  useEffect(() => {
    if (initialDates) {
      setCheckIn(initialDates.checkIn);
      setCheckOut(initialDates.checkOut);
      setGuestsCount(initialDates.guests);
    }
  }, [initialDates]);

  // Calculate Total Price
  const basePrice = activeBookingItem?.price || 0;
  // Banquets are usually event base deposit, rooms are per night
  const calculatedTotalPrice = activeBookingType === 'room' ? basePrice * nights : basePrice;

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim()) {
      setErrorText('Kindly specify both your name and contact phone number.');
      return;
    }

    if (activeBookingItem) {
      const newBooking: Booking = {
        id: `ppb-${Date.now()}`,
        type: activeBookingType || 'room',
        itemId: activeBookingItem.id,
        itemName: activeBookingItem.name,
        checkIn: activeBookingType === 'room' ? checkIn : 'Event Booking Standard',
        checkOut: activeBookingType === 'room' ? checkOut : 'Single Day Event',
        guestsCount: guestsCount,
        totalPrice: calculatedTotalPrice,
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        customerEmail: custEmail.trim() || 'guest@prahladpalace.com',
        status: 'confirmed',
        bookingDate: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        nights: activeBookingType === 'room' ? nights : 1
      };

      onAddBooking(newBooking);
      setSuccessBooking(newBooking);
      setErrorText('');
      setCustName('');
      setCustPhone('');
      setCustEmail('');
    }
  };

  const handleDownloadPDF = (booking: Booking) => {
    // Elegant system print or alert
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-[110] flex items-center justify-center p-4 modal-overlay overflow-y-auto">
      <div className="bg-[#fbf8fd] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header bar */}
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-gray-100 flex justify-between items-center text-[#040c3d]">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#755b00]">person_celebrating</span>
            <h3 className="font-serif text-lg md:text-xl font-bold">Prahlad Guest Portal</h3>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full bg-gray-100 hover:bg-gray-200 p-1 text-gray-500 hover:text-black flex items-center justify-center transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* SUCCESS CONFIRMATION RECEIPT */}
          {successBooking ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-[#25D366]/20 text-[#20b355] rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <span className="material-symbols-outlined text-4xl fill">verified</span>
              </div>
              
              <div className="space-y-1">
                <h3 className="text-[#040c3d] font-serif text-2xl font-bold">Reservation Concluded!</h3>
                <p className="text-gray-500 text-xs">A warm royal Tilak awaits your auspicious arrival in Gwalior.</p>
              </div>

              {/* Printable Receipt layout */}
              <div className="border border-[#ffe08e]/40 rounded-3xl bg-[#040c3d] text-[#ffe08e] p-6 text-left space-y-4 shadow-md max-w-md mx-auto relative overflow-hidden font-mono text-xs">
                
                {/* Decorative crown watermark */}
                <span className="absolute -right-8 -bottom-8 material-symbols-outlined text-9xl text-white/5 font-light pointer-events-none">
                  spa
                </span>

                <div className="flex justify-between items-center border-b border-[#ffe08e]/20 pb-3">
                  <div>
                    <h4 className="font-serif font-bold text-sm">PRAHLAD PALACE GWALIOR</h4>
                    <p className="text-[9px] text-[#ffe08e]/60">OFFICIAL STAY SLIP</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-[#20b355] text-white px-2 py-0.5 rounded text-[8px] font-sans font-bold uppercase tracking-wider">
                      CONFIRMED
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-3 font-mono text-[11px] text-white/90">
                  <div>
                    <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">GUEST NAME</p>
                    <p className="font-semibold text-[#ffe08e]">{successBooking.customerName}</p>
                  </div>
                  <div>
                    <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">BOOKING ID</p>
                    <p className="font-semibold text-[#ffe08e]">{successBooking.id}</p>
                  </div>
                  
                  {successBooking.type === 'room' ? (
                    <>
                      <div>
                        <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">CHAMBER SELECT</p>
                        <p className="font-semibold">{successBooking.itemName}</p>
                      </div>
                      <div>
                        <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">STAY LIMITS</p>
                        <p className="font-semibold">{successBooking.nights} night(s)</p>
                      </div>
                      <div>
                        <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">CHECK-IN</p>
                        <p className="font-semibold">{successBooking.checkIn}</p>
                      </div>
                      <div>
                        <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">CHECK-OUT</p>
                        <p className="font-semibold">{successBooking.checkOut}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-span-2">
                        <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">BANQUET VENUE RESERVE</p>
                        <p className="font-semibold text-white">{successBooking.itemName} ({successBooking.checkOut})</p>
                      </div>
                    </>
                  )}

                  <div>
                    <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">TOTAL ESTIMATED CHARGES</p>
                    <p className="text-sm font-bold text-white">₹{successBooking.totalPrice.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[#ffe08e]/50 text-[9px] uppercase tracking-wider">DATE BOOKED</p>
                    <p className="font-semibold">{successBooking.bookingDate}</p>
                  </div>
                </div>

                <div className="border-t border-[#ffe08e]/20 pt-3 text-center text-[9px] text-[#ffe08e]/50 space-y-1">
                  <p>Our concierge desk will email your detailed itinerary shortly.</p>
                  <p className="font-sans font-bold text-[#ecc246]">+91 70241 25333 • Near Rly Junction</p>
                </div>
              </div>

              {/* Action */}
              <div className="flex gap-3 max-w-sm mx-auto">
                <button
                  onClick={() => handleDownloadPDF(successBooking)}
                  className="w-1/2 py-3 bg-[#040c3d] hover:bg-[#0c1b69] text-white rounded-xl text-xs font-semibold uppercase tracking-wider border border-[#ffe08e]/35 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">print</span> Print Stay Slip
                </button>
                <button
                  onClick={() => setSuccessBooking(null)}
                  className="w-1/2 py-3 bg-[#ffe08e] hover:bg-white text-[#040c3d] rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                >
                  Confirm Another
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* CURRENT TO-BOOK AREA FOR TRIGGERED ROOMS */}
              {activeBookingItem && (
                <div className="bg-gradient-to-tr from-[#040c3d]/95 to-[#1b2352] text-white rounded-2xl p-5 border border-[#ffe08e]/35 shadow-inner">
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-[#ffe08e]/25">
                    <span className="bg-[#ffe08e] text-[#040c3d] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-[9px]">
                      Selected {activeBookingType === 'room' ? 'Royal Suite' : 'Events Banquet'}
                    </span>
                    <span className="text-white/60 font-mono">Prahlad Palace Systems</span>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <h4 className="font-serif text-lg text-[#ffe08e] font-bold">{activeBookingItem.name}</h4>
                      <p className="text-[11px] text-white/70 mt-0.5">
                        {activeBookingType === 'room' ? `${(activeBookingItem as Room).bedType} • ${(activeBookingItem as Room).size}` : `Capacity limit: ${(activeBookingItem as Banquet).capacity}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#ffe08e] text-base font-bold">₹{basePrice.toLocaleString('en-IN')}</p>
                      <p className="text-[9px] text-white/50 uppercase tracking-wider">{activeBookingType === 'room' ? 'per night' : 'setup deposit'}</p>
                    </div>
                  </div>

                  {activeBookingType === 'room' && (
                    <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/10 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9px] tracking-wider text-[#ffe08e] uppercase font-bold">Stay Check-In</label>
                        <input 
                          type="date" 
                          value={checkIn} 
                          min={getTodayStr()}
                          onChange={(e) => {
                            setCheckIn(e.target.value);
                            if (new Date(checkOut) <= new Date(e.target.value)) {
                              setCheckOut(getTomorrowStr(e.target.value));
                            }
                          }}
                          className="w-full bg-[#040c3d] border border-white/20 text-white rounded-lg px-2 py-1 text-xs outline-none" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] tracking-wider text-[#ffe08e] uppercase font-bold">Stay Check-Out</label>
                        <input 
                          type="date" 
                          value={checkOut} 
                          min={getTomorrowStr(checkIn)}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-[#040c3d] border border-white/20 text-white rounded-lg px-2 py-1 text-xs outline-none" 
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/15 text-xs">
                    <div className="space-y-0.5">
                      <p className="text-white/60">Estimated Total:</p>
                      <p className="text-[9px] text-white/40 italic">({activeBookingType === 'room' ? `${nights} night(s)` : 'Single events charge'} and inclusive of complimentary buffet breakfast)</p>
                    </div>
                    <p className="text-[#ffe08e] text-xl font-bold font-mono">₹{calculatedTotalPrice.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              )}

              {/* BOOKING SECURE FORM */}
              {activeBookingItem && (
                <form onSubmit={handleSubmitBooking} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
                  <h4 className="text-gray-800 font-serif font-bold text-base">Your Reserver Credentials</h4>

                  {errorText && (
                    <p className="text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-100">{errorText}</p>
                  )}

                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-semibold text-gray-600">Full Name</label>
                        <input
                          type="text"
                          required
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                          placeholder="Honorable Guest Name"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#040c3d] text-gray-800"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-semibold text-gray-600">Phone Hotline</label>
                        <input
                          type="tel"
                          required
                          value={custPhone}
                          onChange={(e) => {
                            // limit to numerical
                            const clean = e.target.value.replace(/[^0-9+\s-]/g, '');
                            setCustPhone(clean);
                          }}
                          placeholder="e.g. +91 99999 88888"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#040c3d] text-gray-800"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-gray-600">Email Address (for Digital Slip Dispatch)</label>
                      <input
                        type="email"
                        value={custEmail}
                        onChange={(e) => setCustEmail(e.target.value)}
                        placeholder="e.g. noble.traveler@maharaja.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#040c3d] text-gray-800"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#003580] hover:bg-[#002f75] text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md"
                  >
                    Confirm Secure Reservation Ticket
                  </button>
                </form>
              )}

              {/* ACTIVE BOOKINGS LIST STATUS (LOCAL PERSISTED HISTORY) */}
              <div className="space-y-4">
                <h4 className="text-[#040c3d] font-serif font-bold text-base flex items-center gap-1.5 border-b border-gray-100 pb-2">
                  <span className="material-symbols-outlined text-[#755b00]">receipt_long</span>
                  Active Reservations under your Session
                </h4>

                {confirmedBookings.length === 0 ? (
                  <div className="text-center p-8 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200 text-gray-400">
                    <span className="material-symbols-outlined text-3xl font-light mb-1.5">hotel_class</span>
                    <p className="text-xs font-serif font-semibold">No active local room bookings found</p>
                    <p className="text-[10px] text-gray-400 mt-1 max-w-sm mx-auto">Select any of our heritage suites or premium venues above and configure instant digital bookings securely!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {confirmedBookings.map((b) => (
                      <div 
                        key={b.id}
                        className="p-4 bg-white rounded-2xl border border-gray-150 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow"
                      >
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-serif font-bold text-gray-800">{b.itemName}</span>
                            <span className="bg-[#25D366]/20 text-green-700 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider font-sans">
                              CONFIRMED
                            </span>
                          </div>
                          
                          {b.type === 'room' ? (
                            <p className="text-[10px] text-gray-500 font-mono">
                              Stay limits: {b.checkIn} to {b.checkOut} ({b.nights} night(s))
                            </p>
                          ) : (
                            <p className="text-[10px] text-gray-500 font-mono">
                              Banquet Reserved: Single Events Day Setup
                            </p>
                          )}
                          
                          <p className="text-[10px] text-gray-400 font-mono">
                            Guest: {b.customerName} ({b.customerPhone}) • ID: {b.id}
                          </p>
                        </div>

                        <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto gap-2 border-t sm:border-0 pt-2 sm:pt-0 border-gray-100 flex-shrink-0">
                          <span className="text-sm font-bold text-[#755b00] font-mono">₹{b.totalPrice.toLocaleString('en-IN')}</span>
                          <button
                            onClick={() => onCancelBooking(b.id)}
                            className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 p-1.5 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 focus:outline-none"
                            title="Cancel Stay Slip"
                          >
                            <span className="material-symbols-outlined text-[13px] font-extrabold block">cancel</span>
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

        </div>

        {/* Footer info banner */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-3xl text-center border-t border-gray-150 text-[10px] text-gray-400">
          📍 Prahlad Palace Resorts • Sector Area Near Gwalior Rly Junction MP 474002 India
        </div>

      </div>
    </div>
  );
}
