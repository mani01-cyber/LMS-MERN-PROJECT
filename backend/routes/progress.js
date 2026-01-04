const express = require('express');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Update progress (student only)
router.put('/:enrollmentId', auth, requireRole(['student']), async (req, res) => {
  try {
    const { lessonIndex, completed } = req.body;

    const enrollment = await Enrollment.findById(req.params.enrollmentId).populate('course');
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    if (enrollment.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const course = enrollment.course;
    const totalLessons = course.lessons.length;
    
    if (lessonIndex < 0 || lessonIndex >= totalLessons) {
      return res.status(400).json({ message: 'Invalid lesson index' });
    }

    // Use lesson index as identifier
    const lessonId = lessonIndex.toString();

    if (completed) {
      if (!enrollment.completedLessons.includes(lessonId)) {
        enrollment.completedLessons.push(lessonId);
      }
    } else {
      enrollment.completedLessons = enrollment.completedLessons.filter(
        id => id.toString() !== lessonId
      );
    }

    // Calculate progress
    enrollment.progress = totalLessons > 0 
      ? Math.round((enrollment.completedLessons.length / totalLessons) * 100)
      : 0;

    // Update status
    if (enrollment.progress === 100) {
      enrollment.status = 'completed';
    } else if (enrollment.progress > 0) {
      enrollment.status = 'in-progress';
    }

    await enrollment.save();
    await enrollment.populate('course').populate('student', 'name email');

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student progress
router.get('/student/my-progress', auth, requireRole(['student']), async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({
        path: 'course',
        populate: { path: 'instructor', select: 'name email' }
      });

    const progressData = enrollments.map(enrollment => ({
      enrollment: enrollment._id,
      course: enrollment.course,
      progress: enrollment.progress,
      status: enrollment.status,
      completedLessons: enrollment.completedLessons.length,
      totalLessons: enrollment.course.lessons.length,
      enrolledAt: enrollment.enrolledAt,
    }));

    res.json(progressData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get course progress for teacher
router.get('/course/:courseId', auth, requireRole(['teacher']), async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate('student', 'name email');

    const progressData = enrollments.map(enrollment => ({
      student: enrollment.student,
      progress: enrollment.progress,
      status: enrollment.status,
      completedLessons: enrollment.completedLessons.length,
      totalLessons: course.lessons.length,
      enrolledAt: enrollment.enrolledAt,
    }));

    res.json({
      course: {
        id: course._id,
        title: course.title,
        totalLessons: course.lessons.length,
      },
      students: progressData,
      totalEnrolled: enrollments.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

