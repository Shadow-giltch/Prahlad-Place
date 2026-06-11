import { AMENITIES_LIST } from '../data';

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-[10px] tracking-[0.2em] font-sans font-bold text-[#755b00] uppercase mb-2">Hospitality Perfected</p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#040c3d] font-bold">Royal Comforts</h2>
          <div className="h-0.5 w-16 bg-[#755b00] mx-auto mt-4" />
          <p className="text-sm text-gray-500 mt-4 leading-relaxed">
            Every amenity in Prahlad Palace is crafted to wrap you in stately comfort, blending rich heritage aesthetic with modern lifestyle amenities.
          </p>
        </div>

        {/* Bento grid layout / Elegant Lists */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES_LIST.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#fbf8fd] border border-gray-100 hover:border-[#ffe08e]/40 hover:bg-[#ffe08e]/5 transition-all duration-300 group shadow-sm hover:shadow-md"
            >
              {/* Highlight icon container */}
              <div className="w-12 h-12 rounded-full bg-[#ffe08e]/35 text-[#755b00] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
                <span className="material-symbols-outlined text-2xl font-light">
                  {item.icon}
                </span>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <h3 className="font-sans font-semibold text-sm text-[#040c3d] tracking-wide uppercase">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-sans font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Extra luxury note */}
        <div className="mt-12 p-6 rounded-2xl bg-[#040c3d] text-center border border-[#ffe08e]/40 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-[#ffe08e] text-sm font-semibold tracking-wider uppercase font-mono">Need Bespoke Custom Setup?</h4>
            <p className="text-white/60 text-xs">For specialized medical support, tour guides or event security setup.</p>
          </div>
          <a
            href="https://wa.me/917024125333?text=Hello!%20I%20am%20interested%20in%20arranging%20a%20tailored%20request%20for%20my%20stay.%20Please%20assist."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-[#ffe08e] text-[#1b1b1f] hover:bg-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Ask Concierge Desk
          </a>
        </div>

      </div>
    </section>
  );
}
