import { HttpError, readJSON, text } from './api-errors';
export async function readOffer(request) {
  const body = await readJSON(request);
  const value = {
    title: text(body.title, 150),
    description: text(body.description, 500),
    isActive: body.isActive === true,
    ctaLabel: text(body.ctaLabel, 60) || 'Explore programs',
    ctaHref: text(body.ctaHref, 500) || '/courses'
  };
  if (!value.title || !value.description) throw new HttpError(400, 'Add an offer title and description.');
  if (!/^\/(?!\/)/.test(value.ctaHref) || /[\\\r\n]/.test(value.ctaHref)) throw new HttpError(400, 'Use an internal button link such as /courses or /contact.');
  return value;
}
