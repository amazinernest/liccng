import { NextResponse } from 'next/server';
import { getLiveStatus } from '@/lib/youtube';

export const dynamic = 'force-dynamic';

export async function GET() {
  const status = await getLiveStatus();
  return NextResponse.json(status, { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=60' } });
}
