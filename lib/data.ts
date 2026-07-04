/**
* Data fetching utilities for the Hydration Clinic demo
* React Summit 2026
*/

import type { Trip, RewardsBalance, Hotel } from './types';

/**
* Artificial delays (in milliseconds)
*/
export const DELAYS = {
  TRIP: 100, // Fast - critical shell data
  REWARDS: 200, // Medium - secondary widget
  HOTELS: 500, // Slow - recommendation engine
} as const;

/**
* Mock data
*/
const MOCK_TRIP: Trip = {
  id: 'trip-2026-05-15',
  destination: 'Amsterdam, Netherlands',
  startDate: '2026-06-13',
  endDate: '2026-06-17',
  status: 'upcoming',
  hotelName: 'Motel One Amsterdam',
  flightNumber: 'KL1234',
};

const MOCK_REWARDS: RewardsBalance = {
  points: 45280,
  tier: 'gold',
  expiringPoints: 5000,
  expiryDate: '2026-12-31',
};

const MOCK_HOTELS: Hotel[] = [
  {
    id: 'hotel-1',
    name: 'Amsterdam Marriott Hotel',
    location: 'Leidseplein, Amsterdam',
    rating: 4.5,
    pricePerNight: 289,
    imageUrl: '/hotels/marriott.jpg',
    amenities: ['WiFi', 'Gym', 'Restaurant', 'Bar'],
  },
  {
    id: 'hotel-2',
    name: 'Conservatorium Hotel',
    location: 'Museum Quarter, Amsterdam',
    rating: 4.8,
    pricePerNight: 495,
    imageUrl: '/hotels/conservatorium.jpg',
    amenities: ['WiFi', 'Spa', 'Pool', 'Restaurant', 'Concierge'],
  },
  {
    id: 'hotel-3',
    name: 'Pulitzer Amsterdam',
    location: 'Canal District, Amsterdam',
    rating: 4.6,
    pricePerNight: 385,
    imageUrl: '/hotels/pulitzer.jpg',
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Garden'],
  },
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getUpcomingTrip(): Promise<Trip> {
  console.log('[data] Fetching trip data...');
  await sleep(DELAYS.TRIP);
  console.log('[data] Trip data ready');
  return MOCK_TRIP;
}

export async function getRewardsBalance(): Promise<RewardsBalance> {
  console.log('[data] Fetching rewards data...');
  await sleep(DELAYS.REWARDS);
  console.log('[data] Rewards data ready');
  return MOCK_REWARDS;
}

export async function getHotelRecommendations(
  destination: string
): Promise<Hotel[]> {
  console.log(`[data] Fetching hotel recommendations for ${destination}...`);
  await sleep(DELAYS.HOTELS);
  console.log('[data] Hotel recommendations ready');
  return MOCK_HOTELS;
}

export const API_ROUTES = {
  trip: '/api/trip',
  rewards: '/api/rewards',
  hotels: '/api/hotels',
} as const;

