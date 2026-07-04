import { Suspense } from 'react';
import { TripHeader } from '@/components/TripHeader';
import { UpcomingTripSummary } from '@/components/UpcomingTripSummary';
import { RewardsWidget } from '@/components/RewardsWidget';
import { RewardsSkeleton } from '@/components/RewardsSkeleton';
import { HotelRecommendations } from '@/components/HotelRecommendations';
import { HotelRecommendationsSkeleton } from '@/components/HotelRecommendationsSkeleton';
import { SaveTripButton } from '@/components/SaveTripButton';
import { ClientOnlyTimeBadge } from '@/components/ClientOnlyTimeBadge';
import {
  getUpcomingTrip,
  getRewardsBalance,
  getHotelRecommendations,
} from '@/lib/data';

export default async function DashboardV3Page() {
  console.log('[v3] Starting server render');

  const trip = await getUpcomingTrip();

  console.log('[v3] Critical data ready, streaming shell');

  const rewardsPromise = getRewardsBalance();
  const hotelsPromise = getHotelRecommendations(trip.destination);

  return (
    <div className="dashboard">
      <div className="version-badge">v3: Streaming with Suspense</div>

      <TripHeader trip={trip} />
      <UpcomingTripSummary trip={trip} />

      <Suspense fallback={<RewardsSkeleton />}>
        <RewardsWidget promise={rewardsPromise} />
      </Suspense>

      <Suspense fallback={<HotelRecommendationsSkeleton />}>
        <HotelRecommendations promise={hotelsPromise} />
      </Suspense>

      <div className="actions">
        <SaveTripButton tripId={trip.id} />
        <ClientOnlyTimeBadge />
      </div>
    </div>
  );
}
