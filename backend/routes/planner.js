const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const StudentPlanner = require('../models/StudentPlanner');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/documents';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only PDF and image files are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: fileFilter,
});

// Get or create student planner
router.get('/', auth, requireRole(['student']), async (req, res) => {
  try {
    let planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      planner = new StudentPlanner({
        student: req.user._id,
        tasks: [],
        events: [],
        goals: [],
        documents: [],
      });
      await planner.save();
    }
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add task
router.post('/tasks', auth, requireRole(['student']), async (req, res) => {
  try {
    let planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      planner = new StudentPlanner({ student: req.user._id });
    }
    planner.tasks.push(req.body);
    await planner.save();
    res.status(201).json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update task
router.put('/tasks/:taskId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    const task = planner.tasks.id(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    Object.assign(task, req.body);
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete task
router.delete('/tasks/:taskId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    planner.tasks.id(req.params.taskId).remove();
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add event
router.post('/events', auth, requireRole(['student']), async (req, res) => {
  try {
    let planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      planner = new StudentPlanner({ student: req.user._id });
    }
    planner.events.push(req.body);
    await planner.save();
    res.status(201).json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update event
router.put('/events/:eventId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    const event = planner.events.id(req.params.eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    Object.assign(event, req.body);
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete event
router.delete('/events/:eventId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    planner.events.id(req.params.eventId).remove();
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add goal
router.post('/goals', auth, requireRole(['student']), async (req, res) => {
  try {
    let planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      planner = new StudentPlanner({ student: req.user._id });
    }
    planner.goals.push(req.body);
    await planner.save();
    res.status(201).json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update goal
router.put('/goals/:goalId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    const goal = planner.goals.id(req.params.goalId);
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }
    Object.assign(goal, req.body);
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete goal
router.delete('/goals/:goalId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    planner.goals.id(req.params.goalId).remove();
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload document
router.post('/documents', auth, requireRole(['student']), upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    let planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      planner = new StudentPlanner({ student: req.user._id });
    }

    const fileType = req.file.mimetype.includes('pdf') ? 'pdf' : 'image';

    planner.documents.push({
      title: req.body.title || req.file.originalname,
      description: req.body.description || '',
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: fileType,
      fileSize: req.file.size,
    });

    await planner.save();
    res.status(201).json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete document
router.delete('/documents/:documentId', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    const document = planner.documents.id(req.params.documentId);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    // Delete file from filesystem
    if (fs.existsSync(document.filePath)) {
      fs.unlinkSync(document.filePath);
    }

    document.remove();
    await planner.save();
    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get document file
router.get('/documents/:documentId/file', auth, requireRole(['student']), async (req, res) => {
  try {
    const planner = await StudentPlanner.findOne({ student: req.user._id });
    if (!planner) {
      return res.status(404).json({ message: 'Planner not found' });
    }
    const document = planner.documents.id(req.params.documentId);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    if (!fs.existsSync(document.filePath)) {
      return res.status(404).json({ message: 'File not found' });
    }

    res.sendFile(path.resolve(document.filePath));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

