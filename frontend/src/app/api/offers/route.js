import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Offer from '@/models/Offer';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError } from '@/lib/api-errors';
import { readOffer } from '@/lib/offer-input';
export async function GET(request) {
  try {
    const admin = new URL(request.url).searchParams.get('admin') === '1';
    if (admin) await requireAdmin(request);else await connectDB();
    return NextResponse.json(await Offer.find(admin ? {} : {
      isActive: true
    }).sort({
      updatedAt: -1,
      createdAt: -1
    }).lean(), {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function POST(request) {
  try {
    await requireAdmin(request);
    const record = await Offer.create(await readOffer(request));
    return NextResponse.json(record, {
      status: 201
    });
  } catch (error) {
    return apiError(error);
  }
}
