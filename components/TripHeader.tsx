import type { Trip } from '@/lib/types';

export function TripHeader({ trip }: { trip: Trip }) {
  return (
    <header className="trip-header">
      <h1>{trip.destination}</h1>
      <p className="dates">
        {new Date(trip.startDate).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        })}{' '}
        -{' '}
        {new Date(trip.endDate).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </p>
      <span className={`status status-${trip.status}`}>
        {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
      </span>
    </header>
  );
}
