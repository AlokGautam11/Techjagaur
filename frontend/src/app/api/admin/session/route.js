import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError } from '@/lib/api-errors';
export async function GET(request) {
  try {
    const user = await requireAdmin(request);
    return NextResponse.json({
      name: user.name,
      role: user.role
    }, {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
