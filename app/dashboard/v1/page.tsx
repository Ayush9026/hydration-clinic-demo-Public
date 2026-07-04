'use client';

import { useState, useEffect } from 'react';
import { DashboardSkeleton } from '@/components/DashboardSkeleton';
import { TripHeader } from '@/components/TripHeader';
import { UpcomingTripSummary } from '@/components/UpcomingTripSummary';
import { SaveTripButton } from '@/components/SaveTripButton';
import { ClientOnlyTimeBadge } from '@/components/ClientOnlyTimeBadge';
import type { DashboardData, RewardsBalance, Hotel } from '@/lib/types';
import { API_ROUTES } from '@/lib/data';

function ClientRewardsWidget({ rewards }: { rewards: RewardsBalance }) {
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

function ClientHotelRecommendations({ hotels }: { hotels: Hotel[] }) {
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

export default function DashboardV1Page() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    console.log('[v1] Component mounted, starting data fetch');

    Promise.all([
      fetch(API_ROUTES.trip).then((res) => res.json()),
      fetch(API_ROUTES.rewards).then((res) => res.json()),
      fetch(API_ROUTES.hotels).then((res) => res.json()),
    ])
      .then(([trip, rewards, hotels]) => {
        console.log('[v1] All data loaded');
        setData({ trip, rewards, hotels });
      })
      .catch((err) => {
        console.error('[v1] Error:', err);
        setError(err instanceof Error ? err : new Error(String(err)));
      });
  }, []);

  if (error) {
    return (
      <div className="error-state">
        <h1>Error loading dashboard</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  if (!data) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="dashboard">
      <div className="version-badge">v1: Client-Side Waterfall</div>
      <TripHeader trip={data.trip} />
      <UpcomingTripSummary trip={data.trip} />
      <ClientRewardsWidget rewards={data.rewards} />
      <ClientHotelRecommendations hotels={data.hotels} />
      <div className="actions">
        <SaveTripButton tripId={data.trip.id} />
        <ClientOnlyTimeBadge />
      </div>
    </div>
  );
}
