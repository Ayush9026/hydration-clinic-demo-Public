'use client';

import { useState, useEffect } from 'react';

export function ClientOnlyTimeBadge() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(
      new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    );

    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="time-badge">
      <span className="time-label">Local Time:</span>
      <span className="time-value">{time ?? 'Loading...'}</span>
    </div>
  );
}
