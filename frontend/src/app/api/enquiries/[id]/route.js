import { NextResponse } from 'next/server';
import Enquiry from '@/models/Enquiry';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError, validId, readJSON } from '@/lib/api-errors';
export async function PUT(request, {
  params
}) {
  try {
    await requireAdmin(request);
    const {
      id
    } = await params;
    validId(id);
    const body = await readJSON(request);
    if (!['Pending', 'Contacted', 'Resolved'].includes(body.status)) throw new HttpError(400, 'Choose a valid enquiry status.');
    const record = await Enquiry.findByIdAndUpdate(id, {
      $set: {
        status: body.status
      }
    }, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!record) throw new HttpError(404, 'Enquiry not found.');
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
    if (!(await Enquiry.findByIdAndDelete(id))) throw new HttpError(404, 'Enquiry not found.');
    return NextResponse.json({
      message: 'Enquiry removed.'
    });
  } catch (error) {
    return apiError(error);
  }
}
