const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['Student', 'Admin'],
    default: 'Student'
  },
  passwordChangedAt: {
    type: Date
  },
  enrolledCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
}, {
  timestamps: true // Automatically creates createdAt and updatedAt fields
});
if (process.env.NODE_ENV === 'development' && mongoose.models.User && !mongoose.models.User.schema.path('passwordChangedAt')) mongoose.deleteModel('User');
module.exports = mongoose.models.User || mongoose.model('User', userSchema);
