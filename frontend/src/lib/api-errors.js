import { NextResponse } from 'next/server';
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export function apiError(error) {
  if (error instanceof HttpError) return NextResponse.json({
    message: error.message
  }, {
    status: error.status
  });
  if (error.name === 'ValidationError' || error.name === 'CastError' || error instanceof SyntaxError) {
    return NextResponse.json({
      message: 'Check the supplied fields and try again.'
    }, {
      status: 400
    });
  }
  if (error.code === 11000) return NextResponse.json({
    message: 'A course with this slug already exists.'
  }, {
    status: 409
  });
  console.error('Request failed:', error.name || 'UnknownError');
  return NextResponse.json({
    message: 'The service is temporarily unavailable. Please try again.'
  }, {
    status: 503
  });
}
export function validId(id) {
  if (!/^[a-f\d]{24}$/i.test(id || '')) throw new HttpError(400, 'Invalid record ID.');
}
export function text(value, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}
export async function readJSON(request, maxBytes = 16000) {
  if (Number(request.headers.get('content-length')) > maxBytes) throw new HttpError(413, 'Request is too large.');
  const body = await request.text();
  if (Buffer.byteLength(body) > maxBytes) throw new HttpError(413, 'Request is too large.');
  const value = JSON.parse(body);
  if (!value || Array.isArray(value) || typeof value !== 'object') throw new HttpError(400, 'Invalid request body.');
  return value;
}
