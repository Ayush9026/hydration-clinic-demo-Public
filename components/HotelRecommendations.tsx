import type { Hotel } from '@/lib/types';

export async function HotelRecommendations({
  promise,
}: {
  promise: Promise<Hotel[]>;
}) {
  const hotels = await promise;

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
