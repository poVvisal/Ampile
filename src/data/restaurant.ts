export interface RestaurantInfo {
  nameEn: string;
  nameKm: string;
  cuisine: string;
  type: string;
  address: string;
  coordinates: { lat: number; lng: number };
  phonePrimary: string;
  phoneAlternate: string;
  mapsLink: string;
  hours: string;
  services: string[];
  payment: string;
  currency: string;
  rating: number;
  reviewCount: number;
}

export const restaurantInfo: RestaurantInfo = {
  nameEn: "Vannak Tasty Plates",
  nameKm: "ចែវណ្ណៈបាយ",
  cuisine: "Cambodian / Khmer",
  type: "Family-owned",
  address: "JPPG+Q, Phnom Penh 1502, Cambodia",
  coordinates: { lat: 11.5564, lng: 104.9282 },
  phonePrimary: "012 481 957",
  phoneAlternate: "086 367 617",
  mapsLink: "https://maps.app.goo.gl/54TJiRxwFUVhPNau9",
  hours: "Open daily, 11:00 AM–8:30 PM",
  services: ["Dine-in", "Drive-through", "Delivery"],
  payment: "Cash and mobile pay",
  currency: "KHR and USD",
  rating: 4.3,
  reviewCount: 11,
};
