import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, enrollmentsRes] = await Promise.all([
        axios.get('/api/courses'),
        axios.get('/api/enrollments/my-courses'),
      ]);
      setCourses(coursesRes.data);
      setEnrolledCourses(enrollmentsRes.data.map(e => e.course._id));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await axios.post('/api/enrollments', { courseId });
      setEnrolledCourses([...enrolledCourses, courseId]);
      alert('Successfully enrolled in course!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error enrolling in course');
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
          <h1>Available Courses</h1>
        </div>

        {courses.length === 0 ? (
          <div className="empty-state">
            <h2>No courses available</h2>
            <p>Check back later for new courses!</p>
          </div>
        ) : (
          <div className="courses-grid">
            {courses.map(course => {
              const isEnrolled = enrolledCourses.includes(course._id);
              return (
                <div key={course._id} className="course-card">
                  <h3>{course.title}</h3>
                  <p className="course-instructor">By: {course.instructor?.name}</p>
                  <p className="course-description">{course.description}</p>
                  <div className="course-meta">
                    <span>Category: {course.category}</span>
                    <span>Lessons: {course.lessons?.length || 0}</span>
                    <span>Duration: {course.duration}h</span>
                  </div>
                  {isEnrolled ? (
                    <Link
                      to={`/courses/${course._id}`}
                      className="btn btn-success btn-block"
                    >
                      View Course
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course._id)}
                      className="btn btn-primary btn-block"
                    >
                      Enroll Now
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default StudentDashboard;

