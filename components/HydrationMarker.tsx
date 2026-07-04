'use client';

import { useEffect } from 'react';

export function HydrationMarker({ name }: { name: string }) {
  useEffect(() => {
    const markName = `${name}:hydrated`;
    performance.mark(markName);
    const timestamp = Math.round(performance.now());
    console.log(`[hydration] ${name} @ ${timestamp}ms`);

    try {
      performance.measure(`hydration:${name}`, 'navigationStart', markName);
    } catch {
      // navigationStart might not exist
    }
  }, [name]);

  return null;
}
