export function HotelRecommendationsSkeleton() {
  return (
    <section className="hotel-recommendations skeleton">
      <h2>Recommended Hotels</h2>
      <div className="hotel-grid">
        {[1, 2, 3].map((i) => (
          <article key={i} className="hotel-card">
            <div className="hotel-image-placeholder skeleton-box" />
            <div className="hotel-info">
              <div className="skeleton-bar skeleton-bar-large" />
              <div className="skeleton-bar skeleton-bar-medium" />
              <div className="skeleton-bar skeleton-bar-small" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
