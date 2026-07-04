/**
* Type definitions for the Hydration Clinic demo
* React Summit 2026
*/

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  hotelName: string;
  flightNumber: string;
}

export interface RewardsBalance {
  points: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  expiringPoints: number;
  expiryDate: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  pricePerNight: number;
  imageUrl: string;
  amenities: string[];
}

export interface DashboardData {
  trip: Trip;
  rewards: RewardsBalance;
  hotels: Hotel[];
}

