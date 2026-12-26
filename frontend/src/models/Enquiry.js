const mongoose = require('mongoose');
const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    default: '',
    maxlength: 254
  },
  phone: {
    type: String,
    required: true
  },
  courseInterested: {
    type: String,
    default: 'General' // Could be 'Python', 'AI', etc.
  },
  message: {
    type: String
  },
  status: {
    type: String,
    enum: ['Pending', 'Contacted', 'Resolved'],
    default: 'Pending'
  }
}, {
  timestamps: true
});
if (process.env.NODE_ENV === 'development' && mongoose.models.Enquiry?.schema.path('email')?.isRequired) mongoose.deleteModel('Enquiry');
module.exports = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
