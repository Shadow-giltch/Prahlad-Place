import { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center px-4">
      {/* Visual Background Slides */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              className="w-full h-full object-cover ken-burns"
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      {/* Floating Sparkles decorative */}
      <div className="absolute inset-x-0 bottom-16 h-20 bg-gradient-to-t from-[#040c3d]/20 to-transparent pointer-events-none z-10" />

      {/* Content Center */}
      <div className="relative z-20 space-y-6 max-w-3xl mx-auto transform translate-y-4">
        <span className="text-white/80 uppercase tracking-[0.25em] text-xs font-semibold bg-white/10 px-4 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
          A Glorious Heritage Landmark
        </span>

        <h1 className="font-serif text-5xl md:text-7xl text-white drop-shadow-2xl leading-none font-bold">
          Prahlad <span className="shimmer-gold block italic font-normal tracking-wide mt-2 md:mt-3">Palace</span>
        </h1>

        <p className="text-lg md:text-xl text-white/95 font-sans font-light tracking-wide max-w-lg mx-auto">
          Stay Royal. Celebrate Grand. Experience the gilded royalty of historical Gwalior.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <a
            href="https://www.booking.com/hotel/in/prahlad-inn.en-gb.html"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#003580] hover:bg-[#002d6b] text-white px-8 py-4 rounded-xl font-semibold shadow-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] border border-white/10 uppercase tracking-wider text-xs"
          >
            <span className="material-symbols-outlined text-xl">hotel</span>
            Book on Booking.com
          </a>
          
          <a
            href="#rooms-banquets"
            className="w-full sm:w-auto glass-panel text-white hover:text-[#ffe08e] px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-3 transition-all hover:bg-white/5 border border-[#ffe08e]/30 hover:scale-[1.02] text-xs uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-xl">explore</span>
            Explore Rooms & Banquets
          </a>
        </div>
      </div>

      {/* Bounce Down Indicator */}
      <a 
        href="#booking-fields" 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-25 text-[#ffe08e]/60 hover:text-[#ffe08e] animate-bounce text-center transition-colors hidden md:block"
      >
        <p className="text-[9px] tracking-widest uppercase mb-1 font-mono">Book Suites</p>
        <span className="material-symbols-outlined text-2xl">keyboard_double_arrow_down</span>
      </a>
    </section>
  );
}
