import React, { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) {
      alert('Kindly fill in both your name and message enquiry details.');
      return;
    }

    setPending(true);

    // Simulate sending support message to palace administrators
    setTimeout(() => {
      setPending(false);
      setSuccess('Pranam! Your support message has been conveyed to the Palace desk. We will revert in 2-4 hours.');
      setName('');
      setEmail('');
      setMsg('');
    }, 1500);

    setTimeout(() => {
      setSuccess('');
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-[#fbf8fd] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-[10px] tracking-[0.2em] font-sans font-bold text-[#755b00] uppercase mb-2">Connect Instantly</p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#040c3d] font-bold">Get In Touch</h2>
          <div className="h-0.5 w-16 bg-[#755b00] mx-auto mt-4" />
          <p className="text-sm text-gray-500 mt-4 leading-relaxed font-sans">
            Have questions about group stay deals, heritage wedding menus, or royal tours during your Gwalior visit? Write to us directly.
          </p>
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Support and maps info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Quick Cards info */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#040c3d]/5 text-[#040c3d] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined font-light">location_on</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-gray-800 text-sm">Prahlad Palace Gwalior</p>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Near Railway Station, Gwalior, MP 474002, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#040c3d]/5 text-[#040c3d] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined font-light">phone</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-gray-800 text-sm">Concierge Hotline</p>
                  <p className="text-xs text-gray-[#755b00] font-sans font-semibold mt-0.5">+91 70241 25333</p>
                  <p className="text-[10px] text-gray-400 font-sans">Available 24/7 for booking reservations</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#040c3d]/5 text-[#040c3d] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined font-light">mail</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-gray-800 text-sm">Email Correspondence</p>
                  <p className="text-xs text-gray-500 font-sans">reservations@prahladpalace.com</p>
                </div>
              </div>
            </div>

            {/* Google Map of Gwalior */}
            <div className="rounded-3xl overflow-hidden h-72 shadow-inner border border-gray-200">
              <iframe
                title="Prahlad Palace Location on Gwalior Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5252874139556!2d78.18241031502422!3d26.220194083427515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c69784f9067b%3A0xc3457199999b999!2sPrahlad%20Inn!5e0!3m2!1sen!2sin!4v1684321000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Luxury contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-[#040c3d] font-bold">Inquire Directly</h3>
                <p className="text-xs text-gray-500">Need specific custom plans? Share details and we will revert quickly.</p>
              </div>

              {success && (
                <div className="p-4 rounded-xl bg-green-50 text-green-800 text-xs font-medium border border-green-200 flex items-start gap-2">
                  <span className="material-symbols-outlined text-sm fill">check_circle</span>
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500 font-sans tracking-wide">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maharana Pratap"
                      className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#755b00] focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500 font-sans tracking-wide">Email Id</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. grace@royal.com"
                      className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#755b00] focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500 font-sans tracking-wide">Brief of your request / enquiry</label>
                  <textarea
                    required
                    rows={5}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Describe stay dates, catering requests, custom welcome events etc..."
                    className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#755b00] focus:bg-white transition-all text-gray-800 resize-none animate-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className={`w-full py-4 bg-[#040c3d] hover:bg-[#0c1b69] text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    pending ? 'opacity-80 cursor-not-allowed' : ''
                  }`}
                >
                  {pending ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                      Delivering with diligence...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">send</span>
                      Dispatch Private Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
