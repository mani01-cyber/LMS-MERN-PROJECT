import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const TeacherDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('/api/courses/instructor/my-courses');
      setCourses(res.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await axios.delete(`/api/courses/${id}`);
        setCourses(courses.filter(course => course._id !== id));
      } catch (error) {
        alert('Error deleting course');
      }
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">Loading...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="dashboard-header">
          <h1>My Courses</h1>
          <Link to="/teacher/create-course" className="btn btn-primary">
            Create New Course
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className="empty-state">
            <h2>No courses yet</h2>
            <p>Create your first course to get started!</p>
            <Link to="/teacher/create-course" className="btn btn-primary">
              Create Course
            </Link>
          </div>
        ) : (
          <div className="courses-grid">
            {courses.map(course => (
              <div key={course._id} className="course-card">
                <div className="course-header">
                  <h3>{course.title}</h3>
                  <div className="course-actions">
                    <Link
                      to={`/teacher/edit-course/${course._id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="course-description">{course.description}</p>
                <div className="course-meta">
                  <span>Category: {course.category}</span>
                  <span>Students: {course.enrolledStudents?.length || 0}</span>
                  <span>Lessons: {course.lessons?.length || 0}</span>
                </div>
                <Link
                  to={`/courses/${course._id}`}
                  className="btn btn-primary btn-block"
                >
                  View Course
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TeacherDashboard;

