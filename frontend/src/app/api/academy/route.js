import { NextResponse } from 'next/server';
import { getAcademyData } from '@/lib/academy-data';
import { apiError } from '@/lib/api-errors';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    return NextResponse.json(await getAcademyData(), {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
