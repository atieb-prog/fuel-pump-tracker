export const dummyStations = [
  {
    id: 1, 
    name: "PSO",
    location: "Karachi",
    status: "Active",
    address: "Karachi",
    dispensers: 3,
    tanks: 3,
    oils: [
      { type: "Petrol", level: 12500,capacity: 20000 },
      { type: "Diesel", level: 9800, capacity: 15000 },
      { type: "High Octane", level: 4200, capacity: 8000 }
    ],
    lat: 24.8607, 
    lng: 67.0011,
    activeTanks: 3,
    dailyVolume: 140
  },
  {
    id: 2, 
    name: "Shell",
    location: "Lahore",
    status: "Inactive",
    address: "Lahore",
    dispensers: 3,
    tanks: 3,
    oils: [
      { type: "Petrol", level: 6000, capacity: 15000 },
      { type: "Diesel", level: 3000, capacity: 10000 },
      { type: "High Octane", level: 1200, capacity: 5000 }
    ],
    lat: 31.5204,
    lng: 74.3587,
    activeTanks: 3,
    dailyVolume: 95
  },
  {
    id: 3, 
    name: "Total Parco",
    location: "Islamabad",
    status: "Active",
    address: "Islamabad",
    dispensers: 3,
    tanks: 3,
    oils: [
      { type: "Petrol", level: 8900, capacity: 15000 },
      { type: "Diesel", level: 5000, capacity: 10000 },
      { type: "High Octane", level: 2100, capacity: 5000 }
    ],
    lat: 33.6844,
    lng: 73.0479,
    activeTanks: 3,
    dailyVolume: 110
  },
  {
    id: 4, 
    name: "Attock",
    location: "Rawalpindi",
    status: "Active",
    address: "Rawalpindi",
    dispensers: 3,
    tanks: 3,
    oils: [
      { type: "Petrol", level: 11700, capacity: 20000 },
      { type: "Diesel", level: 6700, capacity: 15000 },
      { type: "High Octane", level: 3200, capacity: 8000 }
    ],
    lat: 33.5651,
    lng: 72.6371,
    activeTanks: 3,
    dailyVolume: 120
  }
];