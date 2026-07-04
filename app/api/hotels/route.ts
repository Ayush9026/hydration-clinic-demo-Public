import { NextResponse } from 'next/server';
import { getHotelRecommendations } from '@/lib/data';

export async function GET() {
  try {
    const hotels = await getHotelRecommendations('Amsterdam, Netherlands');
    return NextResponse.json(hotels);
  } catch (error) {
    console.error('Error fetching hotels:', error);
    return NextResponse.json(
      { error: 'Failed to fetch hotels' },
      { status: 500 }
    );
  }
}
