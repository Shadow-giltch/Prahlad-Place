import { useState } from 'react';
import { INITIAL_ROOMS, INITIAL_BANQUETS } from '../data';
import { Room, Banquet } from '../types';

interface RoomsAndBanquetsProps {
  onInitiateBooking: (item: Room | Banquet, type: 'room' | 'banquet') => void;
}

export default function RoomsAndBanquets({ onInitiateBooking }: RoomsAndBanquetsProps) {
  const [activeTab, setActiveTab] = useState<'rooms' | 'banquets'>('rooms');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedBanquet, setSelectedBanquet] = useState<Banquet | null>(null);

  const handleWhatsAppEnquiry = (name: string, price: number) => {
    const text = `Namaste! I am interested in booking the "${name}" (tariff standard around ₹${price}) at Prahlad Palace Gwalior. Could you please check the availability for me?`;
    window.open(`https://wa.me/917024125333?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="rooms-banquets" className="py-20 bg-[#f6f2f7] border-y border-[#ffe08e]/15">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Headings */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[10px] tracking-[0.2em] font-sans font-bold text-[#755b00] uppercase mb-2">Heritage Accommodations & Venues</p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#040c3d] font-bold">Royal Sanctuaries</h2>
          <div className="h-0.5 w-16 bg-[#755b00] mx-auto mt-4" />
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">
            Choose between our pristine, restored historic chambers or our grand, starlit palace event venues to celebrate your unforgettable moments in Gwalior.
          </p>
        </div>

        {/* Dynamic Selector Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white p-1 rounded-full shadow-md border border-gray-200">
            <button
              onClick={() => {
                setActiveTab('rooms');
                setSelectedRoom(null);
                setSelectedBanquet(null);
              }}
              className={`px-8 py-3 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all ${
                activeTab === 'rooms'
                  ? 'bg-[#040c3d] text-white shadow-md'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Suites & Rooms
            </button>
            <button
              onClick={() => {
                setActiveTab('banquets');
                setSelectedRoom(null);
                setSelectedBanquet(null);
              }}
              className={`px-8 py-3 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all ${
                activeTab === 'banquets'
                  ? 'bg-[#040c3d] text-white shadow-md'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Banquets & Lawns
            </button>
          </div>
        </div>

        {/* Content Lists */}
        {activeTab === 'rooms' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INITIAL_ROOMS.map((room) => (
              <div 
                key={room.id}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Image gallery teaser */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.originalImage}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {room.badge && (
                    <div className="absolute top-4 left-4 bg-[#ffe08e] text-[#755b00] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {room.badge}
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-white text-[10px] uppercase font-mono flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">zoom_in</span> Click cards for details
                  </div>
                </div>

                {/* Details text */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-xl text-[#040c3d] font-bold leading-tight hover:text-[#755b00] cursor-pointer" onClick={() => setSelectedRoom(room)}>
                        {room.name}
                      </h3>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xl font-bold text-[#040c3d] block">₹{room.price.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider block">per night</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 font-mono flex items-center gap-1 bg-gray-50 py-1.5 px-2.5 rounded-lg border border-gray-100">
                      <span className="material-symbols-outlined text-sm text-[#755b00]">king_bed</span> {room.bedType}
                      <span className="mx-1">•</span>
                      <span className="material-symbols-outlined text-sm text-[#755b00]">grid_view</span> {room.size}
                    </p>

                    <p className="text-xs text-gray-500 font-sans flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-green-600">visibility</span> View: {room.view}
                    </p>

                    <p className="text-sm text-gray-600 line-clamp-3">
                      {room.shortDesc}
                    </p>
                  </div>

                  {/* Booking Trigger CTA buttons */}
                  <div className="flex flex-col gap-2 pt-6">
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="w-full bg-[#040c3d] hover:bg-[#0c1b69] text-white py-3 rounded-xl font-bold text-center text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">info</span>
                      View Suite Specifications
                    </button>
                    
                    <button
                      onClick={() => onInitiateBooking(room, 'room')}
                      className="w-full bg-[#003580] hover:bg-[#002f73] text-white py-3 rounded-xl font-bold text-center text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">hotel</span>
                      Quick Book Suite
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {INITIAL_BANQUETS.map((banquet) => (
              <div 
                key={banquet.id}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Images */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={banquet.originalImage}
                    alt={banquet.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {banquet.badge && (
                    <div className="absolute top-4 left-4 bg-[#ffe08e] text-[#755b00] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {banquet.badge}
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-white text-[10px] uppercase font-mono flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">zoom_in</span> Click cards for details
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-xl text-[#040c3d] font-bold leading-tight hover:text-[#755b00] cursor-pointer" onClick={() => setSelectedBanquet(banquet)}>
                        {banquet.name}
                      </h3>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xl font-bold text-[#040c3d] block">₹{banquet.price.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider block">deposit book standard</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 font-mono flex items-center gap-1 bg-gray-50 py-1.5 px-2.5 rounded-lg border border-gray-100">
                      <span className="material-symbols-outlined text-sm text-[#755b00]">groups_3</span> Capacity: {banquet.capacity}
                      <span className="mx-1">•</span>
                      <span className="material-symbols-outlined text-sm text-[#755b00]">aspect_ratio</span> Size: {banquet.size}
                    </p>

                    <p className="text-sm text-gray-600 line-clamp-3">
                      {banquet.shortDesc}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 pt-6">
                    <button
                      onClick={() => setSelectedBanquet(banquet)}
                      className="w-full bg-[#040c3d] hover:bg-[#0c1b69] text-white py-3 rounded-xl font-bold text-center text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">info</span>
                      View Deck & Catering Details
                    </button>
                    
                    <button
                      onClick={() => onInitiateBooking(banquet, 'banquet')}
                      className="w-full bg-[#003580] hover:bg-[#002f73] text-white py-3 rounded-xl font-bold text-center text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">dinner_dining</span>
                      Reserve Venue Slots
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Specification: Room Details */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 modal-overlay overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 animate-in fade-in-50 zoom-in-95 duration-200">
              <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-serif text-2xl text-[#040c3d] font-bold">{selectedRoom.name}</h3>
                <button 
                  onClick={() => setSelectedRoom(null)}
                  className="rounded-full bg-gray-100 hover:bg-gray-200 p-1 text-gray-500 hover:text-black flex items-center justify-center transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Images grid inside */}
                <div className="grid grid-cols-3 gap-2">
                  {selectedRoom.images.map((img, i) => (
                    <div key={i} className="relative h-28 md:h-36 rounded-xl overflow-hidden bg-gray-100">
                      <img src={img} alt={`${selectedRoom.name} teaser ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Room Space</p>
                    <p className="text-xs font-bold text-gray-800 mt-1">{selectedRoom.size}</p>
                  </div>
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Beds Layout</p>
                    <p className="text-xs font-bold text-gray-800 mt-1">{selectedRoom.bedType}</p>
                  </div>
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Max Capacity</p>
                    <p className="text-xs font-bold text-gray-800 mt-1">{selectedRoom.maxGuests} Adults</p>
                  </div>
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Base Tariff</p>
                    <p className="text-xs font-bold text-[#755b00] mt-1">₹{selectedRoom.price.toLocaleString('en-IN')} / night</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-[#040c3d] uppercase tracking-wider font-mono">Historical Legacy Overview:</h4>
                  <p className="text-sm text-gray-600 leading-relaxed font-sans">{selectedRoom.descriptionFull}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#040c3d] uppercase tracking-wider font-mono">Elite In-Room Perks & Conveniences:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                    {selectedRoom.amenities.map((amenity, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        <span className="material-symbols-outlined text-green-600 text-sm mt-0.5 fill-none">check_circle</span>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-3xl gap-3 flex flex-col sm:flex-row shadow-inner">
                <button
                  onClick={() => {
                    handleWhatsAppEnquiry(selectedRoom.name, selectedRoom.price);
                    setSelectedRoom(null);
                  }}
                  className="w-full sm:w-1/2 py-3 bg-[#25D366] hover:bg-[#20b255] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm fill">chat</span> WhatsApp Enquire
                </button>
                <button
                  onClick={() => {
                    onInitiateBooking(selectedRoom, 'room');
                    setSelectedRoom(null);
                  }}
                  className="w-full sm:w-1/2 py-3 bg-[#040c3d] hover:bg-[#0c1b69] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">hotel</span> Secure Stay Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Specification: Banquet Details */}
        {selectedBanquet && (
          <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 modal-overlay overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 animate-in fade-in-50 zoom-in-95 duration-200">
              <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-serif text-2xl text-[#040c3d] font-bold">{selectedBanquet.name}</h3>
                <button 
                  onClick={() => setSelectedBanquet(null)}
                  className="rounded-full bg-gray-100 hover:bg-gray-200 p-1 text-gray-500 hover:text-black flex items-center justify-center transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Images grid inside */}
                <div className="grid grid-cols-3 gap-2">
                  {selectedBanquet.images.map((img, i) => (
                    <div key={i} className="relative h-28 md:h-36 rounded-xl overflow-hidden bg-gray-100">
                      <img src={img} alt={`${selectedBanquet.name} teaser ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50 col-span-2">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Venue Coverage Area</p>
                    <p className="text-xs font-bold text-gray-800 mt-1">{selectedBanquet.size}</p>
                  </div>
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Capacity Limit</p>
                    <p className="text-xs font-bold text-gray-800 mt-1">{selectedBanquet.capacity}</p>
                  </div>
                  <div className="border border-gray-100 p-3 rounded-2xl bg-gray-50/50">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Standard Tariff</p>
                    <p className="text-xs font-bold text-[#755b00] mt-1">₹{selectedBanquet.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-[#040c3d] uppercase tracking-wider font-mono">Imperial Ambience & Design Deck:</h4>
                  <p className="text-sm text-gray-600 leading-relaxed font-sans">{selectedBanquet.descriptionFull}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#040c3d] uppercase tracking-wider font-mono">Comprehensive Venue Deliverables Included:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                    {selectedBanquet.amenities.map((amenity, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        <span className="material-symbols-outlined text-amber-600 text-sm mt-0.5 fill-none">celebration</span>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-3xl gap-3 flex flex-col sm:flex-row shadow-inner">
                <button
                  onClick={() => {
                    handleWhatsAppEnquiry(selectedBanquet.name, selectedBanquet.price);
                    setSelectedBanquet(null);
                  }}
                  className="w-full sm:w-1/2 py-3 bg-[#25D366] hover:bg-[#20b255] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm fill">chat</span> WhatsApp Enquire
                </button>
                <button
                  onClick={() => {
                    onInitiateBooking(selectedBanquet, 'banquet');
                    setSelectedBanquet(null);
                  }}
                  className="w-full sm:w-1/2 py-3 bg-[#040c3d] hover:bg-[#0c1b69] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">dinner_dining</span> Reserve Slots Now
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
