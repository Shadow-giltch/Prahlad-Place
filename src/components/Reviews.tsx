import React, { useState } from 'react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [authorName, setAuthorName] = useState('');
  const [stayType, setStayType] = useState('Heritage Deluxe Room');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Calculate overall rating score
  const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = (totalRating / reviews.length).toFixed(1);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      alert('Kindly fill in both your esteemed name and review feedback.');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: authorName.trim(),
      rating: rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      stayType: `Stayed in ${stayType}`,
    };

    // Prepend new review
    setReviews([newReview, ...reviews]);
    
    // Clear form
    setAuthorName('');
    setComment('');
    setRating(5);
    
    // Set success indicator
    setSuccessMessage('Thank you elegantly! Your feedback has been published securely.');
    
    // Simulate auto manager concierge thank you note in 1.5 seconds!
    setTimeout(() => {
      setReviews(currentReviews => {
        return currentReviews.map(r => {
          if (r.id === newReview.id) {
            return {
              ...r,
              response: `Pranam ${newReview.author} ji! Thank you graciously for sharing your royal Gwalior memoirs with us. We have shared your greetings with our entire hospitality crew.`
            };
          }
          return r;
        });
      });
    }, 2000);

    setTimeout(() => {
      setSuccessMessage('');
    }, 4500);
  };

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Trust summary box mimicking verified booking */}
        <div className="bg-gradient-to-tr from-[#fbf8fd] to-[#f6f2f7] rounded-3xl p-8 mb-12 border border-gray-100 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Score box */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-6 border-r border-gray-200/60 w-full">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSzd2vGSegLLazR82kiWO0jVzY9MVQxL_kxRN8B1pt3eY8lC8Om1othd2iBZTGW18M-hCLt1zWtaFh3DUfLGWP8x9KP6Cz-cl0q6KQbHEFKn-sBdJhqmVhTuHzatvI9wvdKUgTkigZeNXhC4z47bOv2s6oAmFwylr0T4clhZ-W5moCm60fvGJMoHZ3PWkL93CwtvgwM7YFMBiQs0ySvwGCO1kGbhs0h-CNfaUpHb6L07X-ZU4epDOBAF3QpoJFqA27e4bH3cUvLbE"
                alt="Booking.com verified badge"
                className="h-7 mb-4 opacity-75"
                referrerPolicy="no-referrer"
              />
              <div className="flex items-center justify-center gap-1.5 bg-[#003580] text-white px-5 py-2 rounded-2xl shadow-sm">
                <span className="text-3xl font-bold font-mono">{averageRating}</span>
                <span className="text-sm font-sans font-medium">/ 5</span>
              </div>
              <h3 className="text-gray-800 font-serif text-lg font-semibold mt-3">Outstanding Heritage</h3>
              <p className="text-xs text-gray-500 font-sans tracking-wide">Based on {reviews.length} Verified Guests memoirs</p>
              
              <div className="flex gap-1 mt-2 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined fill text-amber-500 text-sm">star</span>
                ))}
              </div>
            </div>

            {/* Subratings */}
            <div className="md:col-span-8 space-y-4">
              <h4 className="text-[#040c3d] font-serif text-lg font-bold">What Guests Venerate Most:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                    <span>Heritage Vibe & Decor</span>
                    <span>10.0 / 10</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#003580] rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                    <span>Staff Court Hospitality</span>
                    <span>9.8 / 10</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#003580] rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                    <span>Gwalior culinary delicacy</span>
                    <span>9.6 / 10</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#003580] rounded-full" style={{ width: '96%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                    <span>Suite Hygiene</span>
                    <span>9.9 / 10</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#003580] rounded-full" style={{ width: '99%' }}></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Reviews List */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-[#040c3d] font-serif text-xl font-bold flex items-center gap-2 border-b border-gray-100 pb-3">
              <span className="material-symbols-outlined text-[#755b00]">reviews</span>
              Esteemed Guests Book of Words
            </h3>

            {reviews.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No memoirs yet. Share your experience below!</p>
            ) : (
              <div className="space-y-6">
                {reviews.map((rev) => (
                  <div 
                    key={rev.id} 
                    className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4 animate-in fade-in"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-serif font-bold text-gray-800 text-base">{rev.author}</h4>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-0.5">{rev.stayType} • {rev.date}</p>
                      </div>
                      
                      {/* Starts layout */}
                      <div className="flex gap-0.5 text-xs text-amber-500">
                        {[...Array(rev.rating)].map((_, i) => (
                          <span key={i} className="material-symbols-outlined fill text-sm">star</span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-gray-700 leading-relaxed font-sans font-light italic">
                      "{rev.comment}"
                    </p>

                    {/* General Manager Host Response block */}
                    {rev.response && (
                      <div className="bg-[#f6f2f7] border-l-2 border-[#755b00]/30 rounded-r-xl p-4 text-xs space-y-1.5 self-stretch">
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-xs text-[#755b00] fill">spa</span>
                          <span className="font-semibold text-gray-800 uppercase tracking-wider font-sans">Palace Concierge Desk Response</span>
                        </div>
                        <p className="text-gray-600 leading-relaxed italic">
                          {rev.response}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Review Submission Form card */}
          <div className="lg:col-span-5">
            <div className="p-6 md:p-8 bg-gradient-to-tr from-[#040c3d]/95 to-[#1b2352] rounded-3xl text-white shadow-xl border border-[#ffe08e]/20 sticky top-24">
              <h3 className="font-serif text-xl md:text-2xl text-[#ffe08e] font-bold mb-1">Acknowledge Your Stay</h3>
              <p className="text-white/60 text-xs mb-6">Pen down your precious experience at the Prahlad Palace.</p>

              {successMessage && (
                <div className="mb-6 p-4 rounded-xl bg-green-600/20 border border-green-500/50 text-white font-sans text-xs flex items-start gap-2 animate-pulse">
                  <span className="material-symbols-outlined fill text-sm mt-0.5">check_circle</span>
                  <span>{successMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-4">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold tracking-wider text-[#ffe08e] font-sans">Esteemed Guest Name</label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Diwan Singh"
                    className="w-full bg-[#040c3d]/50 border border-white/20 text-white placeholder-white/35 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#ffe08e] transition-all"
                  />
                </div>

                {/* Stay Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold tracking-wider text-[#ffe08e] font-sans">Sanctuary / Setup experienced</label>
                  <select
                    value={stayType}
                    onChange={(e) => setStayType(e.target.value)}
                    className="w-full bg-[#040c3d] border border-white/20 text-white rounded-xl px-4 py-3 text-xs outline-none focus:border-[#ffe08e] transition-all"
                  >
                    <option value="Heritage Deluxe Room">Heritage Deluxe Room</option>
                    <option value="Rajwada Royal Suite">Rajwada Royal Suite</option>
                    <option value="Prahlad Maharaja Suite">Prahlad Maharaja Suite</option>
                    <option value="Grand Durbar Hall">Grand Durbar Hall Banquet</option>
                    <option value="Raj Darbar Royal Lawn">Raj Darbar Royal Lawn</option>
                  </select>
                </div>

                {/* Rating select stars clickable */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold tracking-wider text-[#ffe08e] font-sans block">Star Rating Allocation</label>
                  <div className="flex gap-2 bg-black/20 p-2.5 rounded-xl w-fit border border-white/5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform active:scale-90"
                      >
                        <span className={`material-symbols-outlined text-2xl cursor-pointer ${
                          star <= rating ? 'fill text-amber-400' : 'text-white/30'
                        }`}>star</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback Comment */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-semibold tracking-wider text-[#ffe08e] font-sans">Feedback Comment Narrative</label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="We felt like real maharajas during our engagement event..."
                    className="w-full bg-[#040c3d]/50 border border-white/20 text-white placeholder-white/35 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#ffe08e] transition-all resize-none"
                  ></textarea>
                </div>

                {/* Actions */}
                <button
                  type="submit"
                  className="w-full py-4.5 bg-[#ffe08e] hover:bg-white text-[#040c3d] font-bold text-xs tracking-widest uppercase rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  Publish to Palace Book
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
