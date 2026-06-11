import React, { useState, useEffect } from 'react';
import { Room, Banquet, Booking } from './types';
import { INITIAL_ROOMS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingBar from './components/BookingBar';
import RoomsAndBanquets from './components/RoomsAndBanquets';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingsManager from './components/BookingsManager';

export default function App() {
  // Load bookings from localStorage for premium, cloud-like persistence
  const [confirmedBookings, setConfirmedBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('prahlad_bookings_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error('Error parsing persisted bookings:', err);
      }
    }
    return [];
  });

  // Track state of search dates in main bar
  const [activeDates, setActiveDates] = useState<{ checkIn: string; checkOut: string; guests: number } | undefined>(undefined);

  // Modal control states
  const [isBookingPortalOpen, setIsBookingPortalOpen] = useState(false);
  const [activeBookingItem, setActiveBookingItem] = useState<Room | Banquet | null>(null);
  const [activeBookingType, setActiveBookingType] = useState<'room' | 'banquet' | null>(null);

  // Save confirmed items whenever list modifies
  useEffect(() => {
    localStorage.setItem('prahlad_bookings_v1', JSON.stringify(confirmedBookings));
  }, [confirmedBookings]);

  const handleOpenBookingsPortal = () => {
    setIsBookingPortalOpen(true);
  };

  const handleCloseBookingsPortal = () => {
    setIsBookingPortalOpen(false);
    setActiveBookingItem(null);
    setActiveBookingType(null);
  };

  const handleAddBooking = (newBooking: Booking) => {
    setConfirmedBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you absolutely certain to cancel this imperial reservation slip?')) {
      setConfirmedBookings((prev) => prev.filter((b) => b.id !== bookingId));
    }
  };

  // Trigger from the BookingBar
  const handleBookingBarSearch = (checkIn: string, checkOut: string, guests: number) => {
    setActiveDates({ checkIn, checkOut, guests });
  };

  const handleBookingBarQuickBook = (checkIn: string, checkOut: string, guests: number) => {
    setActiveDates({ checkIn, checkOut, guests });
    // Default to Deluxe Room (index 0) if nothing selected yet
    setActiveBookingItem(INITIAL_ROOMS[0]);
    setActiveBookingType('room');
    setIsBookingPortalOpen(true);
  };

  // Trigger from specific suite cards
  const handleInitiateCardBooking = (item: Room | Banquet, type: 'room' | 'banquet') => {
    setActiveBookingItem(item);
    setActiveBookingType(type);
    setIsBookingPortalOpen(true);
  };

  // Trigger from mobile sticky Nav "Book Now"
  const handleMobileStickyBook = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveBookingItem(INITIAL_ROOMS[0]);
    setActiveBookingType('room');
    setIsBookingPortalOpen(true);
  };

  return (
    <div id="home" className="min-h-screen bg-[#fbf8fd] relative text-gray-800 antialiased overflow-x-hidden selection:bg-[#ffe08e] selection:text-[#040c3d]">
      
      {/* Navigation Header bar & Drawer */}
      <Header 
        onOpenBookings={handleOpenBookingsPortal} 
        bookingCount={confirmedBookings.length} 
      />

      {/* Hero Carousel */}
      <Hero />

      {/* Booking Bar card */}
      <BookingBar 
        onSearch={handleBookingBarSearch} 
        onOpenQuickBook={handleBookingBarQuickBook} 
      />

      {/* Stats counter sections */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center items-center">
            
            <div className="space-y-2 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors">
              <span className="material-symbols-outlined text-4xl text-[#755b00] font-light">king_bed</span>
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#040c3d] tracking-tight">
                50<span className="shimmer-gold font-sans font-light">+</span>
              </div>
              <div className="text-[10px] tracking-widest text-gray-500 uppercase font-bold font-mono">Chambers & suites</div>
            </div>

            <div className="space-y-2 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors border-y md:border-y-0 md:border-x border-gray-100">
              <span className="material-symbols-outlined text-4xl text-[#755b00] font-light">celebration</span>
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#040c3d] tracking-tight">
                1000<span className="shimmer-gold font-sans font-light">+</span>
              </div>
              <div className="text-[10px] tracking-widest text-gray-500 uppercase font-bold font-mono">Royal banquets & galas hosted</div>
            </div>

            <div className="space-y-2 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors">
              <span className="material-symbols-outlined text-4xl text-[#755b00] font-light">hotel_class</span>
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#040c3d] tracking-tight">
                3★ <span className="text-lg text-[#efc03f] align-middle">Premium rated</span>
              </div>
              <div className="text-[10px] tracking-widest text-gray-500 uppercase font-bold font-mono">Independently verified hotel</div>
            </div>

          </div>
        </div>
      </section>

      {/* History Rebirth description block of Prahlad Palace */}
      <section className="py-20 bg-[#040c3d] text-white overflow-hidden relative border-y border-[#ffe08e]/20">
        
        {/* Subtle decorative crest behind content */}
        <div className="absolute inset-x-0 top-0 h-full w-full opacity-5 select-none pointer-events-none flex items-center justify-center">
          <span className="material-symbols-outlined text-[300px] font-thin">spa</span>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Story text */}
            <div className="space-y-6">
              <p className="text-[9px] tracking-[0.25em] text-[#ffe08e] font-bold uppercase font-mono">Heritage Chronicles Reborn</p>
              <h2 className="text-3xl md:text-5xl font-serif text-[#ffe08e] font-bold leading-tight">The Rebirth of Elegance</h2>
              <div className="h-0.5 w-16 bg-[#ffe08e]/60" />
              
              <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed font-light font-sans">
                <p>
                  Prahlad Palace Gwalior, formerly celebrated as the warm Prahlad Inn, emerges in its state-of-the-art rebirth as Gwalior’s premium luxury refuge. Nestled strategic minutes away from Gwalior Junction railway station and the world-renowned historic fortifications, we blend state-of-the-art comforts with the timeless majesty of Madhya Pradesh.
                </p>
                <p>
                  Every arch, column, and carpet in our mansion reflects a rich legacy of warmth and royal catering, meticulously reimagined for global business executives and leisure travelers seeking refined royal hospitality.
                </p>
              </div>

              {/* Verified Badge booking */}
              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2.5 rounded-xl">
                  <span className="material-symbols-outlined text-green-500 fill-none text-xl">verified_user</span>
                  <div className="text-left font-sans">
                    <p className="text-[9px] text-[#ffe08e] uppercase font-bold tracking-wider">M.P. Tourism registered</p>
                    <p className="text-[11px] text-white/70">Safe & Secure Guest Guidelines</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2.5 rounded-xl">
                  <span className="material-symbols-outlined text-[#ffe08e] text-xl">support_agent</span>
                  <div className="text-left font-sans">
                    <p className="text-[9px] text-[#ffe08e] uppercase font-bold tracking-wider">Round-the-clock Desk</p>
                    <p className="text-[11px] text-white/70">24/7 Butler & Room Dining</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo collage from HTML */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg border border-white/10 group">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M" 
                    alt="Heritage room terrace facing Fort in Gwalior at Sunset with warm glow" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-48 shadow-lg border border-white/10 group">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC63PUaebRzuD2ItPBNgWLBYyfsrGy5cXQJetI6wdlwPuCmfunc86XFaREvBVJNh6YHfk7JC0Pbcbr_41rjk608HiSDMUGF5oJicfU0hDSQ-btmYNmR0lm_RI5g1Ie0IwnD4Sn4H4KEaZjkjC9IPaua0MsIle1fzZ7ETyULabRgzVhtIaDrintLe963BEcDNYd8y5j0z6R5MbPxbLLp9eNuoQ_fwhI-r8EkoAXQ5upsw9KU3c4DQDXAL1qc58oCYq10de1QMuEx2cw" 
                    alt="Fine dining flatware setup on blue tablecloth under soft candlelight" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden h-48 shadow-lg border border-white/10 group">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACS7rnR_6pyWZY2-K5-nr7Ft1VVKz82pTAdP3VBnK06xmtP3QWinmCdF-zmeCQ6YdSBIWfSMqjadQhU_mMdFN09D9reVbGM8jHYD09rw9j4uGAGfyu1xr-mFV09rTRkPt25EC5xH5Rqn1oqnAkmWduip3gS0YNAi00sjIWvHGT8DG3RkfMkcY-5ZBhkR4fCIIt1znHsqALmB4Icn85I_j9VZWqrPuKKr2qCTYmU2LoVmEdF0djnaJESVkp7iHSW3VU2G9fS_LcMtY" 
                    alt="Calming hotel spa bathroom with wooden bowls and flower petals" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg border border-white/10 group">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5AynMnf1TjOMYs_MSrT6TfsqEL-Rf3GO79W1RLju8d24IfupfdzOHSA8vLCHjrPpUonL665u4a5OHjJufJg-BvwBxwrdsOBJVZebBD9I8Kmdsa23xzwfGU6BkKweLXVT_0BaDVHs-W7XKxcAioNqJZqEuWU9vrrdtVZ8Yy5WgOS3TORIRK6T8RwJzmHmqEua65XGkcCHVSmKqzxBdOv1nFoBovssIzGGh8QQGp5t3fLT5QIrVgnr9eMnqr59Q222RnxGPWHLUrB4" 
                    alt="Arched palace main portal lit warmly with architectural spotlights" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Rooms & Banquets toggle views */}
      <RoomsAndBanquets onInitiateBooking={handleInitiateCardBooking} />

      {/* Royal Comforts grid - Amenities */}
      <Amenities />

      {/* Trust stamp verified block */}
      <section className="py-16 bg-[#f6f2f7] border-y border-gray-150">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <img 
            alt="Booking.com approved logo" 
            className="h-9 mx-auto opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSzd2vGSegLLazR82kiWO0jVzY9MVQxL_kxRN8B1pt3eY8lC8Om1othd2iBZTGW18M-hCLt1zWtaFh3DUfLGWP8x9KP6Cz-cl0q6KQbHEFKn-sBdJhqmVhTuHzatvI9wvdKUgTkigZeNXhC4z47bOv2s6oAmFwylr0T4clhZ-W5moCm60fvGJMoHZ3PWkL93CwtvgwM7YFMBiQs0ySvwGCO1kGbhs0h-CNfaUpHb6L07X-ZU4epDOBAF3QpoJFqA27e4bH3cUvLbE"
            referrerPolicy="no-referrer"
          />
          <h3 className="font-serif text-lg md:text-xl font-bold text-gray-800">Listed & Verified on Booking.com</h3>
          <div className="flex items-center justify-center gap-1">
            <span className="material-symbols-outlined fill text-yellow-500">star</span>
            <span className="material-symbols-outlined fill text-yellow-500">star</span>
            <span className="material-symbols-outlined fill text-yellow-500">star</span>
            <span className="material-symbols-outlined fill text-yellow-500">star</span>
            <span className="font-sans font-bold text-sm text-gray-800 ml-2">8.4 Excellent Heritage Rating</span>
          </div>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">Verified booking channels provide instant automated reservation confirmations for our rooms daily.</p>
        </div>
      </section>

      {/* Gallery & Drag and drop Memories uploads */}
      <Gallery />

      {/* Guest Reviews & verified Booking.com counters */}
      <Reviews />

      {/* Contact information form & interactive Google Map */}
      <Contact />

      {/* Footer copyright */}
      <Footer />

      {/* Floating Action Button - Left: Click to direct Phone Call */}
      <a 
        className="fixed bottom-24 left-6 z-40 w-14 h-14 bg-[#ffe08e] text-[#040c3d] rounded-full shadow-2xl flex items-center justify-center hover:bg-white hover:scale-105 transition-all cursor-pointer float-anim border border-[#755b00]/30" 
        href="tel:+917024125333"
        title="Direct phone connection"
      >
        <span className="material-symbols-outlined text-2xl font-bold">call</span>
      </a>

      {/* Floating Action Button - Right: WhatsApp custom dialogue pulse */}
      <a 
        className="fixed bottom-24 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all text-xs cursor-pointer pulse-ring-green" 
        href="https://wa.me/917024125333?text=Pranam%20Prahlad%20Palace%20Gwalior!%20I%20would%20like%20to%20enquire%20about%20your%20heritage%20suites."
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp live support desk"
      >
        <span className="material-symbols-outlined text-2xl relative z-10 fill font-bold">chat</span>
      </a>

      {/* Responsive mobile bottom sticky bar */}
      <div className="fixed bottom-0 w-full z-40 h-16 bg-white border-t border-gray-200 flex justify-around items-stretch shadow-2xl md:hidden">
        <a 
          className="flex-1 flex flex-col items-center justify-center bg-[#ffe08e] text-[#040c3d] active:scale-95 transition-transform" 
          href="tel:+917024125333"
        >
          <span className="material-symbols-outlined text-xl">call</span>
          <span className="text-[9px] tracking-wider uppercase font-semibold mt-1">Direct Call</span>
        </a>
        <button 
          onClick={handleMobileStickyBook}
          className="flex-[2] flex flex-col items-center justify-center bg-[#003580] text-white active:scale-95 transition-transform focus:outline-none"
        >
          <span className="material-symbols-outlined text-xl">hotel</span>
          <span className="text-[9px] tracking-wider uppercase font-bold mt-1">Book Suite Direct</span>
        </button>
        <a 
          className="flex-1 flex flex-col items-center justify-center bg-[#25D366] text-white active:scale-95 transition-transform" 
          href="https://wa.me/917024125333"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="material-symbols-outlined text-xl fill">chat</span>
          <span className="text-[9px] tracking-wider uppercase font-semibold mt-1">WhatsApp</span>
        </a>
      </div>

      {/* Core Booking & Reservation modal manager portal */}
      {isBookingPortalOpen && (
        <BookingsManager
          activeBookingItem={activeBookingItem}
          activeBookingType={activeBookingType}
          confirmedBookings={confirmedBookings}
          onClose={handleCloseBookingsPortal}
          onAddBooking={handleAddBooking}
          onCancelBooking={handleCancelBooking}
          initialDates={activeDates}
        />
      )}

    </div>
  );
}
