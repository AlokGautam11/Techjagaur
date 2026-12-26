import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  _id: { type: String, default: 'director' },
  image: { type: String, required: true },
  imagePublicId: { type: String, required: true },
  alt: { type: String, required: true, maxlength: 250 },
  position: { type: String, enum: ['top', 'center', 'bottom'], default: 'top' },
}, { timestamps: true });

export default mongoose.models.DirectorPhoto || mongoose.model('DirectorPhoto', schema);
