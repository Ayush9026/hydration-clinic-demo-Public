export function DashboardSkeleton() {
  return (
    <div className="dashboard-skeleton">
      <header className="trip-header skeleton">
        <div className="skeleton-bar skeleton-bar-xlarge" />
        <div className="skeleton-bar skeleton-bar-medium" />
        <div className="skeleton-bar skeleton-bar-small" />
      </header>

      <section className="trip-summary skeleton">
        <div className="skeleton-bar skeleton-bar-large" />
        <div className="detail-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="detail-item">
              <div className="skeleton-bar skeleton-bar-small" />
              <div className="skeleton-bar skeleton-bar-medium" />
            </div>
          ))}
        </div>
      </section>

      <section className="rewards-widget skeleton">
        <div className="skeleton-bar skeleton-bar-large" />
        <div className="skeleton-bar skeleton-bar-xlarge" />
        <div className="skeleton-bar skeleton-bar-medium" />
      </section>

      <section className="hotel-recommendations skeleton">
        <div className="skeleton-bar skeleton-bar-large" />
        <div className="hotel-grid">
          {[1, 2, 3].map((i) => (
            <article key={i} className="hotel-card">
              <div className="skeleton-box" />
              <div className="skeleton-bar skeleton-bar-medium" />
              <div className="skeleton-bar skeleton-bar-small" />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
