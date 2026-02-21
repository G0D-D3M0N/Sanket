export const mockVolunteers = [
  { id: 1, name: "Priya Sharma", role: "Volunteer", location: { lat: 19.0760, lng: 72.8777 }, distance: "0.5km", level: "Gold", verified: true, rating: 4.8, services: ["First Aid", "Escort"], available: true },
  { id: 2, name: "Anjali Gupta", role: "Volunteer", location: { lat: 19.0800, lng: 72.8800 }, distance: "1.2km", level: "Silver", verified: true, rating: 4.5, services: ["Escort"], available: true },
  { id: 3, name: "Sneha Patel", role: "Volunteer", location: { lat: 19.0700, lng: 72.8700 }, distance: "0.8km", level: "Platinum", verified: true, rating: 5.0, services: ["First Aid", "Legal Help"], available: true },
  { id: 4, name: "Meera Singh", role: "Volunteer", location: { lat: 19.0850, lng: 72.8900 }, distance: "2.0km", level: "Bronze", verified: false, rating: 4.0, services: ["Escort"], available: false },
  { id: 5, name: "Riya Desai", role: "Volunteer", location: { lat: 19.0650, lng: 72.8600 }, distance: "1.5km", level: "Gold", verified: true, rating: 4.7, services: ["First Aid"], available: true },
];

export const mockRoutes = [
  {
    id: 1,
    name: "Andheri Station to Versova Beach",
    coordinates: [
      { lat: 19.1197, lng: 72.8464 },
      { lat: 19.1250, lng: 72.8350 },
      { lat: 19.1317, lng: 72.8214 }
    ],
    safetyRating: 4.5,
    color: "green",
    reviewCount: 127,
    timeBasedSafety: {
      "day": { rating: 5, color: "green" },
      "evening": { rating: 4, color: "yellow" },
      "night": { rating: 2, color: "red" }
    }
  },
  {
    id: 2,
    name: "Juhu Beach to Santacruz Station",
    coordinates: [
      { lat: 19.0980, lng: 72.8260 },
      { lat: 19.0890, lng: 72.8350 },
      { lat: 19.0800, lng: 72.8400 }
    ],
    safetyRating: 3.8,
    color: "yellow",
    reviewCount: 85,
    timeBasedSafety: {
      "day": { rating: 4, color: "yellow" },
      "evening": { rating: 3, color: "yellow" },
      "night": { rating: 1, color: "red" }
    }
  },
  {
    id: 3,
    name: "Marine Drive Promenade",
    coordinates: [
      { lat: 18.9440, lng: 72.8230 },
      { lat: 18.9500, lng: 72.8200 },
      { lat: 18.9600, lng: 72.8150 }
    ],
    safetyRating: 4.9,
    color: "green",
    reviewCount: 300,
    timeBasedSafety: {
      "day": { rating: 5, color: "green" },
      "evening": { rating: 5, color: "green" },
      "night": { rating: 4, color: "green" }
    }
  }
];
