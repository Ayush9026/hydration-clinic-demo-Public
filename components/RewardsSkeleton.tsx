export function RewardsSkeleton() {
  return (
    <section className="rewards-widget skeleton">
      <h2>Rewards Balance</h2>
      <div className="rewards-content">
        <div className="points-display">
          <span className="skeleton-bar skeleton-bar-large" />
          <span className="skeleton-bar skeleton-bar-small" />
        </div>
        <div className="skeleton-bar skeleton-bar-medium" />
        <div className="skeleton-bar skeleton-bar-medium" />
      </div>
    </section>
  );
}
