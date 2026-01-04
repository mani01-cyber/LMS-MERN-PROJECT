const mongoose = require('mongoose');

const studentPlannerSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  tasks: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    dueDate: Date,
    completed: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
  events: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    eventDate: {
      type: Date,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
  goals: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    targetDate: Date,
    completed: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
  documents: [{
    title: {
      type: String,
      required: true,
    },
    description: String,
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'image'],
      required: true,
    },
    fileSize: Number,
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
});

studentPlannerSchema.index({ student: 1 }, { unique: true });

module.exports = mongoose.model('StudentPlanner', studentPlannerSchema);

