import { Room, Banquet, Review, GalleryItem } from './types';

export const HERO_SLIDES = [
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADG_hjwAC-xIy0nOhzDxjmlXkN3DKeQQbgL2OMJr_c5FHO0Ckp43_3UZODoIWwHHa-23G-XIhbwFC4BJ-veZDuTBe28psQPhdyXLibUlCk264UH4Zgi6fgP3GvUkj7zPt9Ks_iVTKmv9IudDqj1hCShLjRJyxt76yVI-N2XUC-mIjBvxkQ0wAGSuLy9AJCGEpEIyEszDmYE8_lomIXYuLzTj_3NPULO07yKLveFJm4WyTrVp-vgZU3pfcyf4tH8K_cKvlDrJq4br4',
    alt: 'Luxurious heritage hotel lobby in Gwalior featuring intricate marble flooring, crystal chandeliers, and gold leaf accents on the walls under warm evening lighting. The atmosphere is majestic, regal, and exceptionally premium.'
  },
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi0BD0yCNODAUsUiZix9_ra6-CMLycOp7qK-zjul87xqWB_e4v45ECAN0vJd0daaOzm2_iranzg--PQm4Wltc7c36WZyPVuzeDU9hn9EtVr_pLgRGsLkohli8hwR6DUGKqERUk-v_K_8-Ljz8JaOMaernJm0pKma2RkZiaCsGx7r2gMMeFYMYAHtci64I3UZmCbYPSzKVWte4d93n-xe2_nKaXno8diUZpXQdVZWuy87YQnBv6309TXwk816thEEsG-YenKZl2-Js',
    alt: 'A grand luxury suite with a king-sized bed adorned with royal navy silk linens and gold embroidery. Large windows overlook the Gwalior city skyline at sunset, casting a soft orange glow throughout the elegantly decorated room.'
  }
];

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'heritage-deluxe',
    name: 'Heritage Deluxe Room',
    shortDesc: 'Traditional elegance with state-of-the-art comforts. Perfect for couples and business travelers.',
    size: '320 sqft',
    view: 'Gwalior City View',
    bedType: 'Royal King Bed',
    price: 2910,
    maxGuests: 3,
    badge: 'Best Value',
    originalImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcfzbIeblQtb3lib4xyjD7JlgzDVNm2uOxTX5FKJ8ja6EYUECOadPQZ9Fdz0zgk2OeOlBipT5GIBTsX7bfaBHNvDiXbNaJf7F9rQYhrkMBGZ-TmENb29xSJJkdcAZjtkpMVo-LzsJt5gSsS89NYtjbZeswfHqLDVfg44a7e89EOApQQ1wsCqI9AS9Kx-jx2tXrHr096QUeNrHMvNV8lAejLNZd6g5a8aTVbVALv1fLeXekbozrxPhCviHHmp8ZI-xJDKUEyyTVcvE',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcfzbIeblQtb3lib4xyjD7JlgzDVNm2uOxTX5FKJ8ja6EYUECOadPQZ9Fdz0zgk2OeOlBipT5GIBTsX7bfaBHNvDiXbNaJf7F9rQYhrkMBGZ-TmENb29xSJJkdcAZjtkpMVo-LzsJt5gSsS89NYtjbZeswfHqLDVfg44a7e89EOApQQ1wsCqI9AS9Kx-jx2tXrHr096QUeNrHMvNV8lAejLNZd6g5a8aTVbVALv1fLeXekbozrxPhCviHHmp8ZI-xJDKUEyyTVcvE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRZa1dgR6AqoomSKg8_j4VBwaZHMIZFeWcbH98I8MevccPy4HTGiPoSlnwsGdoka29NL_TgppkpK_jasBhsSWiUb6BBEBPMwA-sFDBIEsPyPv19TM1dzNxl5j06iBRZia8jrcSXDKPSU8CWsFjEK3HvNnqs7Cl-sSAH3l14sw6AYiMT-Dc82W-lhJ2aTMxgzB6aJ0WbCRXjbNQV8YZ42GICQ8Pui2HiEeTYLvtGLyRxKJ8TfkVNlRfa4sYhreA6S67U8mEc4SRnd0'
    ],
    amenities: ['Free Premium High-Speed Wi-Fi', 'Complimentary Royal Breakfast Buffet', 'Individually Controlled AC', '43" LED Smart TV with Satellite channels', 'Premium Tea & Coffee Brewer', '24/7 Butler & Room Service', 'Luxury Bath toiletries by Forest Essentials', 'Personal digital safe deposit box'],
    descriptionFull: 'Our Heritage Deluxe Room combines classic Indian aesthetics with contemporary hospitality. Outfitted with intricate teakwood furniture, rich upholstery, handpicked royal rugs, and soft recessed ambient lighting. Perfect for discerning travelers who value space and legacy atmosphere.'
  },
  {
    id: 'rajwada-suite',
    name: 'Rajwada Royal Suite',
    shortDesc: 'A taste of princely royalty featuring master four-poster bed and majestic views.',
    size: '560 sqft',
    view: 'Gwalior Fort & Garden View',
    bedType: 'Four-poster King Bed',
    price: 5450,
    maxGuests: 4,
    badge: 'Most Popular',
    originalImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi0BD0yCNODAUsUiZix9_ra6-CMLycOp7qK-zjul87xqWB_e4v45ECAN0vJd0daaOzm2_iranzg--PQm4Wltc7c36WZyPVuzeDU9hn9EtVr_pLgRGsLkohli8hwR6DUGKqERUk-v_K_8-Ljz8JaOMaernJm0pKma2RkZiaCsGx7r2gMMeFYMYAHtci64I3UZmCbYPSzKVWte4d93n-xe2_nKaXno8diUZpXQdVZWuy87YQnBv6309TXwk816thEEsG-YenKZl2-Js',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCi0BD0yCNODAUsUiZix9_ra6-CMLycOp7qK-zjul87xqWB_e4v45ECAN0vJd0daaOzm2_iranzg--PQm4Wltc7c36WZyPVuzeDU9hn9EtVr_pLgRGsLkohli8hwR6DUGKqERUk-v_K_8-Ljz8JaOMaernJm0pKma2RkZiaCsGx7r2gMMeFYMYAHtci64I3UZmCbYPSzKVWte4d93n-xe2_nKaXno8diUZpXQdVZWuy87YQnBv6309TXwk816thEEsG-YenKZl2-Js',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCORcktr74bsIceAjIJhGMXSyC6RD5x0DInUCa58kNOBZ59blNtNj-ixmS_Govds-f1XfYQg8aQ2VuXckOabqC4ujPC-Nc3KZ4L6PdyQhqmlrz3pob27QvUstrvOluZmmw2zgL0v8uc53cvfyqxXb81MCTt6mf-lOIpqtoXgjron0IeEvbNfjODCdKX0_qZ59Jh78PNp5LEqVCARPVjtd6Qo1aTc5AcQruIDqYkoZlxwo2X9ru9ykleJntrUvtBDqocy3IxrXhlWHo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M'
    ],
    amenities: ['Welcome Drink upon Arrival', 'Fort View Balcony with traditional jaali carvings', 'Free Premium Wi-Fi & Lounge access', 'Complimentary gourmet high tea', 'Espresso Capsule Coffee machine', '55" Ultra-HD Smart TV with soundbar', 'Plush Silk Robes & Slip-on Slippers', 'Minibar, Ironing board & Walk-in Closet'],
    descriptionFull: 'The Rajwada Royal Suite transports you straight to Gwalior’s rich royal golden era. Designed with custom handcrafted elements, including beautiful ceiling frescoes, traditional Indian motifs, and a spectacular balcony. Indulge in bespoke butler service and exquisite views of Gwalior’s medieval fort.'
  },
  {
    id: 'maharaja-presidential',
    name: 'Prahlad Maharaja Suite',
    shortDesc: 'The ultimate royal sanctuary with a multi-room setup, private workspace, and dining quarters.',
    size: '850 sqft',
    view: '360° Panoramic Gwalior Fort View',
    bedType: 'Imperial Grand King Bed',
    price: 8990,
    maxGuests: 5,
    badge: 'Imperial Luxury',
    originalImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADG_hjwAC-xIy0nOhzDxjmlXkN3DKeQQbgL2OMJr_c5FHO0Ckp43_3UZODoIWwHHa-23G-XIhbwFC4BJ-veZDuTBe28psQPhdyXLibUlCk264UH4Zgi6fgP3GvUkj7zPt9Ks_iVTKmv9IudDqj1hCShLjRJyxt76yVI-N2XUC-mIjBvxkQ0wAGSuLy9AJCGEpEIyEszDmYE8_lomIXYuLzTj_3NPULO07yKLveFJm4WyTrVp-vgZU3pfcyf4tH8K_cKvlDrJq4br4',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADG_hjwAC-xIy0nOhzDxjmlXkN3DKeQQbgL2OMJr_c5FHO0Ckp43_3UZODoIWwHHa-23G-XIhbwFC4BJ-veZDuTBe28psQPhdyXLibUlCk264UH4Zgi6fgP3GvUkj7zPt9Ks_iVTKmv9IudDqj1hCShLjRJyxt76yVI-N2XUC-mIjBvxkQ0wAGSuLy9AJCGEpEIyEszDmYE8_lomIXYuLzTj_3NPULO07yKLveFJm4WyTrVp-vgZU3pfcyf4tH8K_cKvlDrJq4br4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRZa1dgR6AqoomSKg8_j4VBwaZHMIZFeWcbH98I8MevccPy4HTGiPoSlnwsGdoka29NL_TgppkpK_jasBhsSWiUb6BBEBPMwA-sFDBIEsPyPv19TM1dzNxl5j06iBRZia8jrcSXDKPSU8CWsFjEK3HvNnqs7Cl-sSAH3l14sw6AYiMT-Dc82W-lhJ2aTMxgzB6aJ0WbCRXjbNQV8YZ42GICQ8Pui2HiEeTYLvtGLyRxKJ8TfkVNlRfa4sYhreA6S67U8mEc4SRnd0'
    ],
    amenities: ['VIP Airport / Station Luxury pickup & drop', 'Complimentary champagne bottle on arrival', 'Special in-suite chef banquet service', 'Separate heritage living room & dining lounge', 'Private study & royalty library corner', 'Premium jacuzzi tub & hydrotherapy shower', '24/7 dedicated private royal concierge desk'],
    descriptionFull: 'Offering unmatched opulence, the Prahlad Maharaja Suite represents the absolute crest of grand luxurious living. Decorated with magnificent Gwalior-style arches, hand-carved pillars, antique crystal chandeliers, and museum-quality heritage art. Enjoy high-profile comfort, luxury privacy, and your own private terrace dinner.'
  }
];

export const INITIAL_BANQUETS: Banquet[] = [
  {
    id: 'grand-durbar',
    name: 'Grand Durbar Hall',
    shortDesc: 'Regal indoor banquet hall decorated with gold leaf gilding and crystal chandeliers.',
    size: '5,200 sqft',
    capacity: '150 - 350 Guests',
    price: 45000,
    badge: 'Most Luxurious',
    originalImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC63PUaebRzuD2ItPBNgWLBYyfsrGy5cXQJetI6wdlwPuCmfunc86XFaREvBVJNh6YHfk7JC0Pbcbr_41rjk608HiSDMUGF5oJicfU0hDSQ-btmYNmR0lm_RI5g1Ie0IwnD4Sn4H4KEaZjkjC9IPaua0MsIle1fzZ7ETyULabRgzVhtIaDrintLe963BEcDNYd8y5j0z6R5MbPxbLLp9eNuoQ_fwhI-r8EkoAXQ5upsw9KU3c4DQDXAL1qc58oCYq10de1QMuEx2cw',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC63PUaebRzuD2ItPBNgWLBYyfsrGy5cXQJetI6wdlwPuCmfunc86XFaREvBVJNh6YHfk7JC0Pbcbr_41rjk608HiSDMUGF5oJicfU0hDSQ-btmYNmR0lm_RI5g1Ie0IwnD4Sn4H4KEaZjkjC9IPaua0MsIle1fzZ7ETyULabRgzVhtIaDrintLe963BEcDNYd8y5j0z6R5MbPxbLLp9eNuoQ_fwhI-r8EkoAXQ5upsw9KU3c4DQDXAL1qc58oCYq10de1QMuEx2cw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADG_hjwAC-xIy0nOhzDxjmlXkN3DKeQQbgL2OMJr_c5FHO0Ckp43_3UZODoIWwHHa-23G-XIhbwFC4BJ-veZDuTBe28psQPhdyXLibUlCk264UH4Zgi6fgP3GvUkj7zPt9Ks_iVTKmv9IudDqj1hCShLjRJyxt76yVI-N2XUC-mIjBvxkQ0wAGSuLy9AJCGEpEIyEszDmYE8_lomIXYuLzTj_3NPULO07yKLveFJm4WyTrVp-vgZU3pfcyf4tH8K_cKvlDrJq4br4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5AynMnf1TjOMYs_MSrT6TfsqEL-Rf3GO79W1RLju8d24IfupfdzOHSA8vLCHjrPpUonL665u4a5OHjJufJg-BvwBxwrdsOBJVZebBD9I8Kmdsa23xzwfGU6BkKweLXVT_0BaDVHs-W7XKxcAioNqJZqEuWU9vrrdtVZ8Yy5WgOS3TORIRK6T8RwJzmHmqEua65XGkcCHVSmKqzxBdOv1nFoBovssIzGGh8QQGp5t3fLT5QIrVgnr9eMnqr59Q222RnxGPWHLUrB4'
    ],
    amenities: ['Regal Stage Backdrop & Accent Lighting', 'Advanced Bose Surround Audio & Cordless Mics', 'Full Central AC with climate controls', 'Exquisite cutlery & gold line fine bone china', 'Experienced event coordinator & royal hospitality team', 'Spacious private celebrity dynamic groom & bride makeup suites', 'Customisable palace catering menu access'],
    descriptionFull: 'The Grand Durbar Hall offers an exceptional backdrop for majestic weddings, historic family milestones, and imperial-level conferences. Boasting 18-foot high ceilings, royal arch design, double marble columns, and real gold leaf highlights. This indoor palace setting handles up to 350 guests with majestic comfort.'
  },
  {
    id: 'raj-darbar-lawn',
    name: 'Raj Darbar Royal Lawn',
    shortDesc: 'Stunning open-air garden lawn with Gwalior Fort as a background. Ideal for grand royal weddings.',
    size: '14,500 sqft',
    capacity: '400 - 1000 Guests',
    price: 75000,
    badge: 'Majestic Heritage Space',
    originalImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5AynMnf1TjOMYs_MSrT6TfsqEL-Rf3GO79W1RLju8d24IfupfdzOHSA8vLCHjrPpUonL665u4a5OHjJufJg-BvwBxwrdsOBJVZebBD9I8Kmdsa23xzwfGU6BkKweLXVT_0BaDVHs-W7XKxcAioNqJZqEuWU9vrrdtVZ8Yy5WgOS3TORIRK6T8RwJzmHmqEua65XGkcCHVSmKqzxBdOv1nFoBovssIzGGh8QQGp5t3fLT5QIrVgnr9eMnqr59Q222RnxGPWHLUrB4',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5AynMnf1TjOMYs_MSrT6TfsqEL-Rf3GO79W1RLju8d24IfupfdzOHSA8vLCHjrPpUonL665u4a5OHjJufJg-BvwBxwrdsOBJVZebBD9I8Kmdsa23xzwfGU6BkKweLXVT_0BaDVHs-W7XKxcAioNqJZqEuWU9vrrdtVZ8Yy5WgOS3TORIRK6T8RwJzmHmqEua65XGkcCHVSmKqzxBdOv1nFoBovssIzGGh8QQGp5t3fLT5QIrVgnr9eMnqr59Q222RnxGPWHLUrB4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCORcktr74bsIceAjIJhGMXSyC6RD5x0DInUCa58kNOBZ59blNtNj-ixmS_Govds-f1XfYQg8aQ2VuXckOabqC4ujPC-Nc3KZ4L6PdyQhqmlrz3pob27QvUstrvOluZmmw2zgL0v8uc53cvfyqxXb81MCTt6mf-lOIpqtoXgjron0IeEvbNfjODCdKX0_qZ59Jh78PNp5LEqVCARPVjtd6Qo1aTc5AcQruIDqYkoZlxwo2X9ru9ykleJntrUvtBDqocy3IxrXhlWHo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M'
    ],
    amenities: ['Sprawling landscaped royal lawns', 'Scenic backdrop of historic Gwalior Fort architecture', 'Professional stage lighting & decorative light-ups', 'Massive valet royal parking space for 150+ cars', 'Grand palace gate ceremonial entrance', 'Integrated high-capacity outdoor buffet counters', 'Exclusive luxury VIP lounges in the gardens'],
    descriptionFull: 'The magnificent Raj Darbar Garden Lawn offers a dreamlike layout for spectacular heritage weddings and majestic grand galas. Framed by Gwalior’s traditional stone architecture and towering majestic palms, this lawn lights up romantically under the evening stars. Capable of playing host to up to 1000 guests in unmatched elegance.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Vikramaditya Rao',
    rating: 5,
    comment: 'An absolutely grand experience. From the warm welcoming tilak to the high tea on the royal terrace, everything whispered heritage. Prahlad Palace is a magnificent resurrection of classic luxury in Gwalior. The rooms are spotless, bed was incredibly comfortable and the staff treated us like royalty.',
    date: '2026-05-20',
    stayType: 'Stayed in Rajwada Royal Suite',
    response: 'Thank you Vikramaditya ji for your kind words! We work hard to preserve Gwalior’s legacy hospitality and are thrilled you felt like royalty. We look forward to your next visit.'
  },
  {
    id: 'rev-2',
    author: 'Meenakshi Sharma',
    rating: 5,
    comment: 'Hosted my brother’s engagement at the Grand Durbar Hall and our guests couldn’t stop praising the venue and food. The crystal chandeliers and royal arches provided perfect photography spots. Deepest gratitude to the Prahlad Palace team for making it memorable!',
    date: '2026-06-02',
    stayType: 'Organised Banquet Event',
    response: 'Congratulations to the family, Meenakshi ji! It was our sheer pleasure hosting your beautiful event. Wishing the couple a blessed path ahead.'
  },
  {
    id: 'rev-3',
    author: 'Donald K.',
    rating: 4,
    comment: 'Authentic palace design, modern amenities, high-speed Wi-Fi worked great for my remote calls. Close to the Gwalior Railway Station and only minutes away from Gwalior Fort. Highly recommended!',
    date: '2026-06-08',
    stayType: 'Stayed in Heritage Deluxe Room'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-UXXTwf-Y8iQGBiu6Rp2-Ipe1nrtqzYOOfoocnlMn4DhyqirUl63AKa0wLn-Ir-m27v6-8Yjn9CukQ2-Do3jwH6qNoOWuejQ9Q1MgHFU8kVL1VsObBsLLfwwlGN0TSXEmXySrZPnOfXlChpd0mq1WdSTX4qvQ-Q2x4RtW3T0MmpjObP7lisrsNH54cPHaPhgFemR1heLItFYpcP1CpWKhgTqeyrl8IGw7PrXYCEsjagvigZF5ffMppnZpVmNtp8tja88O2q2f3M',
    alt: 'Luxury hotel room terrace in Gwalior during golden hour overlooking historic Gwalior Fort',
    isUserUploaded: false
  },
  {
    id: 'gal-2',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC63PUaebRzuD2ItPBNgWLBYyfsrGy5cXQJetI6wdlwPuCmfunc86XFaREvBVJNh6YHfk7JC0Pbcbr_41rjk608HiSDMUGF5oJicfU0hDSQ-btmYNmR0lm_RI5g1Ie0IwnD4Sn4H4KEaZjkjC9IPaua0MsIle1fzZ7ETyULabRgzVhtIaDrintLe963BEcDNYd8y5j0z6R5MbPxbLLp9eNuoQ_fwhI-r8EkoAXQ5upsw9KU3c4DQDXAL1qc58oCYq10de1QMuEx2cw',
    alt: 'Premium dining setup in Prahlad Palace with bone china and gold cutlery',
    isUserUploaded: false
  },
  {
    id: 'gal-3',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACS7rnR_6pyWZY2-K5-nr7Ft1VVKz82pTAdP3VBnK06xmtP3QWinmCdF-zmeCQ6YdSBIWfSMqjadQhU_mMdFN09D9reVbGM8jHYD09rw9j4uGAGfyu1xr-mFV09rTRkPt25EC5xH5Rqn1oqnAkmWduip3gS0YNAi00sjIWvHGT8DG3RkfMkcY-5ZBhkR4fCIIt1znHsqALmB4Icn85I_j9VZWqrPuKKr2qCTYmU2LoVmEdF0djnaJESVkp7iHSW3VU2G9fS_LcMtY',
    alt: 'Quiet luxury spa bathroom in Prahlad Palace with stone and rose petals',
    isUserUploaded: false
  },
  {
    id: 'gal-4',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5AynMnf1TjOMYs_MSrT6TfsqEL-Rf3GO79W1RLju8d24IfupfdzOHSA8vLCHjrPpUonL665u4a5OHjJufJg-BvwBxwrdsOBJVZebBD9I8Kmdsa23xzwfGU6BkKweLXVT_0BaDVHs-W7XKxcAioNqJZqEuWU9vrrdtVZ8Yy5WgOS3TORIRK6T8RwJzmHmqEua65XGkcCHVSmKqzxBdOv1nFoBovssIzGGh8QQGp5t3fLT5QIrVgnr9eMnqr59Q222RnxGPWHLUrB4',
    alt: 'Grand entry gates of Prahlad Palace beautifully lit at night',
    isUserUploaded: false
  },
  {
    id: 'gal-5',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCORcktr74bsIceAjIJhGMXSyC6RD5x0DInUCa58kNOBZ59blNtNj-ixmS_Govds-f1XfYQg8aQ2VuXckOabqC4ujPC-Nc3KZ4L6PdyQhqmlrz3pob27QvUstrvOluZmmw2zgL0v8uc53cvfyqxXb81MCTt6mf-lOIpqtoXgjron0IeEvbNfjODCdKX0_qZ59Jh78PNp5LEqVCARPVjtd6Qo1aTc5AcQruIDqYkoZlxwo2X9ru9ykleJntrUvtBDqocy3IxrXhlWHo',
    alt: 'Elegant sitting area styled as high-end luxury Gwalior cafe',
    isUserUploaded: false
  },
  {
    id: 'gal-6',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKAUI2X1Gelocz1TaIimv6bKF4KHOkXw1o3Hun-SryzGbUmkl_itSe8bLf3TA8fG2G0B9TXKuaRak2idys-vWK8n41r2u_i2CxrwDD0vl7eXNJl3xYD9CqEPz8L1n-a93ntNpozBFeigzQzxJEYpHGyc9L7tT6Xi1irEb75Y_7n28MjK0rOLLq0YKdRXEna_nKu4iiihQx8DZgNX70Evv8sl3jPep5-97XCbnyQW1QrF7I4Gl_EYx1hiXfzaaRe1f9nCB5oAuftyI',
    alt: 'Lavish traditional breakfast on the royal terrace overlooking hills of Gwalior',
    isUserUploaded: false
  }
];

export const AMENITIES_LIST = [
  { icon: 'wifi', title: 'High-Speed Wi-Fi', desc: 'Secure, continuous optical fiber connectivity inside all chambers & lounges.' },
  { icon: 'breakfast_dining', title: 'Royal Breakfast', desc: 'Savour fresh, traditional Indore & Gwalior delicacies alongside global breakfast choices.' },
  { icon: 'local_parking', title: 'Secure Parking', desc: 'Spacious in-yard parking area with round-the-clock camera monitoring and valet services.' },
  { icon: 'ac_unit', title: 'Heritage Cooling', desc: 'Whisper-quiet air conditioning systems that preserve historical design.' },
  { icon: 'tv', title: 'Pro Smart TV', desc: 'High definition Smart TVs loaded with Disney+ Hotstar, Netflix, and top-tier channels.' },
  { icon: 'room_service', title: '24/7 Butler Service', desc: 'Prompt round-the-clock room dining and personalized valet services at a touch.' },
  { icon: 'spa', title: 'Wellness Spa', desc: 'Therapeutic Ayurvedic massage and healing sound treatments by expert masseurs (On-demand).' },
  { icon: 'meeting_room', title: 'Durbar Boardroom', desc: 'Regal meeting spaces equipped for confidential company retreats and corporate meets.' },
  { icon: 'local_shuttle', title: 'Station Pickup', desc: 'Graceful luxury vehicle reception directly from Gwalior Junction (Available on request).' }
];
