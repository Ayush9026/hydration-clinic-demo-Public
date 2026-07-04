import { NextResponse } from 'next/server';
import { getRewardsBalance } from '@/lib/data';

export async function GET() {
  try {
    const rewards = await getRewardsBalance();
    return NextResponse.json(rewards);
  } catch (error) {
    console.error('Error fetching rewards:', error);
    return NextResponse.json(
      { error: 'Failed to fetch rewards' },
      { status: 500 }
    );
  }
}
