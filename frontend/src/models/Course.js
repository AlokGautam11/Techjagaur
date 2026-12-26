const mongoose = require('mongoose');
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  slug: {
    type: String,
    trim: true,
    maxlength: 180
  },
  description: {
    type: String,
    required: true,
    maxlength: 5000
  },
  instructor: {
    type: String,
    required: true,
    maxlength: 150
  },
  duration: {
    type: String,
    required: true,
    maxlength: 100
  },
  thumbnail: {
    type: String,
    default: '/images/course-thumbnail.jpg'
  },
  thumbnailPublicId: {
    type: String,
    default: ''
  },
  syllabus: [{
    type: String,
    maxlength: 500
  }],
  price: {
    type: Number,
    min: 0,
    default: null
  },
  offeredPrice: {
    type: Number,
    min: 0,
    default: null
  },
  category: {
    type: String,
    enum: ['Development', 'AI & Data', 'Cybersecurity', 'Programming', 'Robotics & IoT'],
    default: 'Programming'
  },
  level: {
    type: String,
    default: 'Beginner friendly',
    maxlength: 150
  },
  tags: [{
    type: String,
    maxlength: 60
  }],
  color: {
    type: String,
    enum: ['purple', 'blue', 'mint', 'amber', 'rose'],
    default: 'purple'
  },
  icon: {
    type: String,
    enum: ['code', 'spark', 'shield', 'terminal', 'layers'],
    default: 'code'
  },
  project: {
    type: String,
    maxlength: 500,
    default: ''
  },
  audience: {
    type: String,
    maxlength: 2000,
    default: ''
  },
  preparation: {
    type: String,
    maxlength: 2000,
    default: ''
  },
  outcomes: [{
    type: String,
    maxlength: 500
  }],
  isPublished: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  sortOrder: {
    type: Number,
    default: 0,
    min: 0,
    max: 9999
  }
}, {
  timestamps: true
});
if (process.env.NODE_ENV === 'development' && mongoose.models.Course && !mongoose.models.Course.schema.path('isPublished')) mongoose.deleteModel('Course');
module.exports = mongoose.models.Course || mongoose.model('Course', courseSchema);
