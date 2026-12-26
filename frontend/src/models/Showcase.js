import mongoose from 'mongoose';

const showcaseSchema = new mongoose.Schema({
  kind: { type: String, enum: ['award', 'photo'], required: true, immutable: true },
  title: { type: String, required: true, maxlength: 150 },
  description: { type: String, required: true, maxlength: 2000 },
  image: { type: String, required: true },
  imagePublicId: { type: String, default: '' },
  alt: { type: String, required: true, maxlength: 250 },
  category: { type: String, default: '', maxlength: 60 },
  organization: { type: String, default: '', maxlength: 150 },
  recipient: { type: String, default: '', maxlength: 150 },
  year: { type: Number, default: null, min: 1900, max: 2200 },
  isPublished: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0, min: 0, max: 9999 },
}, { timestamps: true });

showcaseSchema.index({ kind: 1, isPublished: 1, sortOrder: 1, createdAt: -1 });
export default mongoose.models.Showcase || mongoose.model('Showcase', showcaseSchema);
