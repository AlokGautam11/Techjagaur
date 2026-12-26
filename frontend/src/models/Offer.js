const mongoose = require('mongoose');
const offerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  ctaLabel: {
    type: String,
    default: 'Explore programs',
    maxlength: 60
  },
  ctaHref: {
    type: String,
    default: '/courses',
    maxlength: 500
  }
}, {
  timestamps: true
});
if (process.env.NODE_ENV === 'development' && mongoose.models.Offer && !mongoose.models.Offer.schema.path('ctaHref')) mongoose.deleteModel('Offer');
module.exports = mongoose.models.Offer || mongoose.model('Offer', offerSchema);
