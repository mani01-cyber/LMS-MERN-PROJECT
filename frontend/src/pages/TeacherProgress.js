import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './Progress.css';

const TeacherProgress = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCourses = useCallback(async () => {
    try {
      const res = await axios.get('/api/courses/instructor/my-courses');
      setCourses(res.data);
      if (res.data.length > 0) {
        setSelectedCourse(prev => prev || res.data[0]._id);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProgress = useCallback(async (courseId) => {
    try {
      const res = await axios.get(`/api/progress/course/${courseId}`);
      setProgressData(res.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (selectedCourse) {
      fetchProgress(selectedCourse);
    }
  }, [selectedCourse, fetchProgress]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">Loading...</div>
      </>
    );
  }

  if (courses.length === 0) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="empty-state">
            <h2>No courses yet</h2>
            <p>Create courses to track student progress!</p>
            <Link to="/teacher/create-course" className="btn btn-primary">
              Create Course
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="progress-header">
          <h1>Student Progress</h1>
        </div>

        <div className="course-selector">
          <label>Select Course:</label>
          <select
            value={selectedCourse || ''}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="course-select"
          >
            {courses.map(course => (
              <option key={course._id} value={course._id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        {progressData && (
          <div className="progress-summary-card">
            <h2>{progressData.course.title}</h2>
            <div className="summary-stats">
              <div className="summary-stat">
                <span className="summary-label">Total Enrolled</span>
                <span className="summary-value">{progressData.totalEnrolled}</span>
              </div>
              <div className="summary-stat">
                <span className="summary-label">Total Lessons</span>
                <span className="summary-value">{progressData.course.totalLessons}</span>
              </div>
            </div>

            {progressData.students.length === 0 ? (
              <div className="empty-state-small">
                <p>No students enrolled in this course yet.</p>
              </div>
            ) : (
              <div className="students-progress-table">
                <table>
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Progress</th>
                      <th>Lessons Completed</th>
                      <th>Status</th>
                      <th>Enrolled Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {progressData.students.map((student, index) => (
                      <tr key={index}>
                        <td>{student.student.name}</td>
                        <td>
                          <div className="progress-bar-small-container">
                            <div
                              className="progress-bar-small"
                              style={{ width: `${student.progress}%` }}
                            />
                            <span className="progress-text">{student.progress}%</span>
                          </div>
                        </td>
                        <td>{student.completedLessons} / {student.totalLessons}</td>
                        <td>
                          <span className={`status-badge status-${student.status}`}>
                            {student.status.replace('-', ' ')}
                          </span>
                        </td>
                        <td>{new Date(student.enrolledAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default TeacherProgress;

