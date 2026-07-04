import { TripHeader } from '@/components/TripHeader';
import { UpcomingTripSummary } from '@/components/UpcomingTripSummary';
import { SaveTripButton } from '@/components/SaveTripButton';
import { ClientOnlyTimeBadge } from '@/components/ClientOnlyTimeBadge';
import {
  getUpcomingTrip,
  getRewardsBalance,
  getHotelRecommendations,
} from '@/lib/data';
import type { RewardsBalance, Hotel } from '@/lib/types';

function RewardsWidget({ rewards }: { rewards: RewardsBalance }) {
  return (
    <section className="rewards-widget">
      <h2>Rewards Balance</h2>
      <div className="rewards-content">
        <div className="points-display">
          <span className="points-value">{rewards.points.toLocaleString()}</span>
          <span className="points-label">points</span>
        </div>
        <div className={`tier-badge tier-${rewards.tier}`}>
          {rewards.tier.charAt(0).toUpperCase() + rewards.tier.slice(1)} Member
        </div>
        {rewards.expiringPoints > 0 && (
          <p className="expiry-warning">
            {rewards.expiringPoints.toLocaleString()} points expiring on{' '}
            {new Date(rewards.expiryDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        )}
      </div>
    </section>
  );
}

function HotelRecommendations({ hotels }: { hotels: Hotel[] }) {
  return (
    <section className="hotel-recommendations">
      <h2>Recommended Hotels</h2>
      <div className="hotel-grid">
        {hotels.map((hotel) => (
          <article key={hotel.id} className="hotel-card">
            <div className="hotel-image-placeholder">
              <span className="placeholder-text">Hotel Image</span>
            </div>
            <div className="hotel-info">
              <h3>{hotel.name}</h3>
              <p className="hotel-location">{hotel.location}</p>
              <div className="hotel-meta">
                <span className="rating">⭐ {hotel.rating.toFixed(1)}</span>
                <span className="price">${hotel.pricePerNight}/night</span>
              </div>
              <div className="amenities">
                {hotel.amenities.slice(0, 3).map((amenity) => (
                  <span key={amenity} className="amenity-badge">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default async function DashboardV2Page() {
  console.log('[v2] Starting server render');

  const trip = await getUpcomingTrip();
  const rewards = await getRewardsBalance();
  const hotels = await getHotelRecommendations(trip.destination);

  console.log('[v2] All data ready, rendering HTML');

  return (
    <div className="dashboard">
      <div className="version-badge">v2: Server-First Boundaries</div>
      <TripHeader trip={trip} />
      <UpcomingTripSummary trip={trip} />
      <RewardsWidget rewards={rewards} />
      <HotelRecommendations hotels={hotels} />
      <div className="actions">
        <SaveTripButton tripId={trip.id} />
        <ClientOnlyTimeBadge />
      </div>
    </div>
  );
}
