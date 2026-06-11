import { useState } from 'react';

interface HeaderProps {
  onOpenBookings: () => void;
  bookingCount: number;
}

export default function Header({ onOpenBookings, bookingCount }: HeaderProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const navLinks = [
    { name: 'Home', icon: 'home', href: '#' },
    { name: 'Suites & Banquets', icon: 'king_bed', href: '#rooms-banquets' },
    { name: 'Royal Comforts', icon: 'pool', href: '#amenities' },
    { name: 'Guest Memories', icon: 'photo_library', href: '#gallery' },
    { name: 'Guest Reviews', icon: 'rate_review', href: '#reviews' },
    { name: 'Get In Touch', icon: 'contact_support', href: '#contact' },
  ];

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-8 h-16 bg-[#040c3d]/75 backdrop-blur-xl border-b border-[#755b00]/30 shadow-md">
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleNav} 
            className="text-[#ffe08e] hover:text-[#ecc246] transition-colors focus:outline-none p-1"
            aria-label="Open Navigation Menu"
          >
            <span className="material-symbols-outlined text-3xl font-light">menu</span>
          </button>
          
          <div className="text-sm font-semibold text-[#ffe08e] border border-[#ffe08e]/50 rounded-full w-8 h-8 flex items-center justify-center font-mono bg-[#040c3d]">
            P
          </div>
        </div>

        <a href="#" className="text-[#ffe08e] font-serif text-lg md:text-xl tracking-wider select-none font-semibold">
          Prahlad Palace <span className="text-xs font-sans tracking-widest text-[#ecc246] block md:inline md:ml-2 uppercase text-center">Gwalior</span>
        </a>

        {/* Guest Center Trigger Button */}
        <button 
          onClick={onOpenBookings}
          className="relative w-10 h-10 rounded-full bg-white/5 border border-[#ffe08e]/30 hover:border-[#ffe08e]/70 flex items-center justify-center text-[#ffe08e] transition-all hover:bg-white/10"
          title="Guest Core Booking Centre"
        >
          <span className="material-symbols-outlined text-2xl font-light"></span>
          {bookingCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold border border-[#040c3d] animate-bounce">
              {bookingCount}
            </span>
          )}
        </button>
      </header>

      {/* Side Navigation Drawer */}
      <nav 
        className={`fixed inset-y-0 left-0 w-80 bg-[#040c3d] z-[60] transform ${
          isNavOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-out shadow-2xl flex flex-col p-6 border-r border-[#ffe08e]/20`}
      >
        <div className="flex justify-between items-center pb-6 border-b border-[#ffe08e]/20">
          <div className="flex items-center gap-2">
            <span className="text-lg font-serif text-[#ffe08e] font-bold">Prahlad Palace</span>
          </div>
          <button 
            onClick={toggleNav}
            className="text-[#ffe08e] hover:text-[#ecc246] focus:outline-none p-1"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Drawer Links */}
        <div className="flex flex-col py-6 gap-3 flex-1 overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsNavOpen(false)}
              className="text-[#ffe08e]/90 p-3 hover:bg-white/5 hover:text-[#ffe08e] rounded-xl flex items-center gap-4 transition-all border border-transparent hover:border-[#ffe08e]/20 group"
            >
              <span className="material-symbols-outlined text-2xl text-[#ecc246] group-hover:scale-110 transition-transform">
                {link.icon}
              </span>
              <span className="font-sans font-medium text-sm tracking-wide">
                {link.name}
              </span>
            </a>
          ))}
        </div>

        <div className="pt-4 border-t border-[#ffe08e]/20 text-center">
          <p className="text-white/40 text-[10px] tracking-widest uppercase font-mono mb-2">Heritage Gwalior Stay</p>
          <a 
            href="tel:+917024125333" 
            className="inline-flex items-center gap-2 text-[#ffe08e] hover:text-[#ecc246] font-mono text-xs"
          >
            <span className="material-symbols-outlined text-sm">call</span> +91 70241 25333
          </a>
        </div>
      </nav>

      {/* Backdrop overlay */}
      {isNavOpen && (
        <div 
          onClick={toggleNav}
          className="fixed inset-0 bg-black/60 z-[55] modal-overlay transition-opacity duration-300 pointer-events-auto"
        />
      )}
    </>
  );
}
