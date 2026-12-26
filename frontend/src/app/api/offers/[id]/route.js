import { NextResponse } from 'next/server';
import Offer from '@/models/Offer';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError, validId } from '@/lib/api-errors';
import { readOffer } from '@/lib/offer-input';
export async function PUT(request, {
  params
}) {
  try {
    await requireAdmin(request);
    const {
      id
    } = await params;
    validId(id);
    const record = await Offer.findByIdAndUpdate(id, {
      $set: await readOffer(request)
    }, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!record) throw new HttpError(404, 'Offer not found.');
    return NextResponse.json(record);
  } catch (error) {
    return apiError(error);
  }
}
export async function DELETE(request, {
  params
}) {
  try {
    await requireAdmin(request);
    const {
      id
    } = await params;
    validId(id);
    if (!(await Offer.findByIdAndDelete(id))) throw new HttpError(404, 'Offer not found.');
    return NextResponse.json({
      message: 'Offer removed.'
    });
  } catch (error) {
    return apiError(error);
  }
}
