export interface Room {
  id: string;
  name: string;
  shortDesc: string;
  size: string;
  view: string;
  bedType: string;
  price: number;
  originalImage: string;
  images: string[];
  maxGuests: number;
  badge?: string;
  amenities: string[];
  descriptionFull: string;
}

export interface Banquet {
  id: string;
  name: string;
  shortDesc: string;
  size: string;
  capacity: string;
  price: number;
  originalImage: string;
  images: string[];
  badge?: string;
  amenities: string[];
  descriptionFull: string;
}

export interface Booking {
  id: string;
  type: 'room' | 'banquet';
  itemId: string;
  itemName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  status: 'confirmed' | 'cancelled';
  bookingDate: string;
  nights: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  stayType: string;
  response?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  isUserUploaded: boolean;
}
