import type { RewardsBalance } from '@/lib/types';

export async function RewardsWidget({
  promise,
}: {
  promise: Promise<RewardsBalance>;
}) {
  const rewards = await promise;

  return (
    <section className="rewards-widget">
      <h2>Rewards Balance</h2>
      <div className="rewards-content">
        <div className="points-display">
          <span className="points-value">
            {rewards.points.toLocaleString()}
          </span>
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
