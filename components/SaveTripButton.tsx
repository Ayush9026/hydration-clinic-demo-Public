'use client';

import { useState } from 'react';
import { HydrationMarker } from './HydrationMarker';

export function SaveTripButton({ tripId }: { tripId: string }) {
  const [saved, setSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    setSaved(true);
    setIsLoading(false);
    console.log(`[action] Trip ${tripId} saved`);
  };

  return (
    <>
      <HydrationMarker name="save-trip-button" />
      <button
        type="button"
        onClick={handleSave}
        disabled={saved || isLoading}
        className={`save-button ${saved ? 'saved' : ''} ${isLoading ? 'loading' : ''}`}
      >
        {isLoading ? 'Saving...' : saved ? '✓ Saved' : 'Save Trip'}
      </button>
    </>
  );
}
