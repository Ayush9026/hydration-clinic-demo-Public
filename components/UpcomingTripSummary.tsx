import type { Trip } from '@/lib/types';

export function UpcomingTripSummary({ trip }: { trip: Trip }) {
  return (
    <section className="trip-summary">
      <h2>Your Trip Details</h2>
      <div className="detail-grid">
        <div className="detail-item">
          <span className="label">Hotel</span>
          <span className="value">{trip.hotelName}</span>
        </div>
        <div className="detail-item">
          <span className="label">Flight</span>
          <span className="value">{trip.flightNumber}</span>
        </div>
        <div className="detail-item">
          <span className="label">Destination</span>
          <span className="value">{trip.destination}</span>
        </div>
      </div>
    </section>
  );
}
