export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040c3d] text-white pt-16 pb-32 border-t border-[#ffe08e]/10">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-10">
        
        {/* Brand name */}
        <div className="space-y-2">
          <div className="font-serif text-3xl md:text-4xl text-[#ffe08e] font-bold tracking-wider">
            Prahlad Palace
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#ecc246] font-mono">
            Near Railway Station, Gwalior (M.P.)
          </p>
        </div>

        {/* Footer shortcuts */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
          <a href="#" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Heritage Wing
          </a>
          <a href="#rooms-banquets" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Luxury Suites
          </a>
          <a href="#rooms-banquets" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Banquets & Lawns
          </a>
          <a href="#gallery" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Memories
          </a>
          <a href="#amenities" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Royal Comforts
          </a>
          <a href="#reviews" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Guest Memoirs
          </a>
          <a href="#contact" className="text-white/60 hover:text-[#ffe08e] text-xs font-sans tracking-wide transition-colors">
            Direct Inquire
          </a>
        </nav>

        {/* Divider */}
        <div className="h-px bg-white/5 max-w-lg mx-auto" />

        {/* Copyright */}
        <div className="space-y-4 max-w-md mx-auto">
          <p className="text-[11px] text-white/40 leading-relaxed font-sans">
            © {currentYear} Prahlad Palace Gwalior (Formerly Prahlad Inn). All rights reserved. 
            <br />
            Our signature heritage hospitality blends seamless digital reservations with regal services.
          </p>
          
          <div className="flex justify-center gap-4 text-white/30 text-[10px] font-mono">
            <span>Security verified</span>
            <span>•</span>
            <span>Direct booking guarantees</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
