import { NextResponse } from 'next/server';
import { getUpcomingTrip } from '@/lib/data';

export async function GET() {
  try {
    const trip = await getUpcomingTrip();
    return NextResponse.json(trip);
  } catch (error) {
    console.error('Error fetching trip:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trip' },
      { status: 500 }
    );
  }
}
