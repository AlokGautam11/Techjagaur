import { NextResponse } from 'next/server';
import Showcase from '@/models/Showcase';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError } from '@/lib/api-errors';
import { getShowcase } from '@/lib/showcase-data';
import { showcaseKind, readShowcase, cleanupShowcaseUpload } from '@/lib/showcase-input';

export const dynamic = 'force-dynamic';
export async function GET(request) {
  try {
    const params = new URL(request.url).searchParams;
    const kind = showcaseKind(params.get('kind'));
    let records;
    if (params.get('admin') === '1') {
      await requireAdmin(request);
      records = await Showcase.find({ kind }).sort({ sortOrder: 1, createdAt: -1 }).lean();
    } else records = await getShowcase(kind);
    return NextResponse.json(records, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return apiError(error); }
}

export async function POST(request) {
  let value;
  try {
    await requireAdmin(request);
    value = await readShowcase(request);
    const record = await Showcase.create(value);
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    await cleanupShowcaseUpload(value);
    return apiError(error);
  }
}
