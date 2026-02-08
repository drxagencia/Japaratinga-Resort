export interface Amenity {
  icon: string;
  label: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  maxGuests: number;
  basePrice: number;
  promoPrice: number;
  image: string;
  amenities: Amenity[];
  size: string; // e.g., "32m²"
}

export interface BookingState {
  checkIn: string; // ISO date string
  checkOut: string; // ISO date string
  adults: number;
  children: number;
  destination: string;
}

export interface GuestInfo {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}
