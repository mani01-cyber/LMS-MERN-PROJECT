const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    default: 'General',
  },
  duration: {
    type: Number, // in hours
    default: 0,
  },
  price: {
    type: Number,
    default: 0,
  },
  lessons: [{
    title: String,
    content: String,
    videoUrl: String,
    thumbnailUrl: String,
    duration: Number, // in minutes
  }],
  enrolledStudents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Course', courseSchema);

