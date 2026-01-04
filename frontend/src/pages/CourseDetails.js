import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';
import { getVideoThumbnail } from '../utils/videoUtils';
import './CourseDetails.css';

const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCourse = useCallback(async () => {
    try {
      const res = await axios.get(`/api/courses/${id}`);
      setCourse(res.data);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchEnrollment = useCallback(async () => {
    try {
      const res = await axios.get('/api/enrollments/my-courses');
      const enrollment = res.data.find(e => e.course._id === id);
      setEnrollment(enrollment);
    } catch (error) {
      console.error('Error fetching enrollment:', error);
    }
  }, [id]);

  useEffect(() => {
    fetchCourse();
    if (user?.role === 'student') {
      fetchEnrollment();
    }
  }, [id, user, fetchCourse, fetchEnrollment]);

  const handleLessonToggle = async (lessonIndex) => {
    if (!enrollment) return;
    
    const lessonId = lessonIndex.toString();
    const isCompleted = enrollment.completedLessons.includes(lessonId);
    
    try {
      const res = await axios.put(`/api/progress/${enrollment._id}`, {
        lessonIndex,
        completed: !isCompleted,
      });
      setEnrollment(res.data);
      fetchCourse();
    } catch (error) {
      alert('Error updating progress');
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

  if (!course) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="error-state">Course not found</div>
        </div>
      </>
    );
  }

  const isEnrolled = user?.role === 'student' && enrollment;

  return (
    <>
      <Navbar />
      <div className="container">
        <Link to={user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'} className="back-link">
          ← Back to Dashboard
        </Link>
        
        <div className="course-details">
          <div className="course-info">
            <h1>{course.title}</h1>
            <p className="course-instructor">Instructor: {course.instructor?.name}</p>
            <div className="course-meta-info">
              <span>Category: {course.category}</span>
              <span>Duration: {course.duration}h</span>
              <span>Lessons: {course.lessons.length}</span>
            </div>
            <p className="course-full-description">{course.description}</p>
          </div>

          {user?.role === 'teacher' && (
            <div className="teacher-actions">
              <Link to={`/teacher/edit-course/${course._id}`} className="btn btn-secondary">
                Edit Course
              </Link>
            </div>
          )}

          {user?.role === 'student' && !isEnrolled && (
            <div className="enroll-section">
              <button
                onClick={async () => {
                  try {
                    await axios.post('/api/enrollments', { courseId: id });
                    await fetchEnrollment();
                    alert('Successfully enrolled!');
                  } catch (error) {
                    alert(error.response?.data?.message || 'Error enrolling');
                  }
                }}
                className="btn btn-primary btn-large"
              >
                Enroll in Course
              </button>
            </div>
          )}

          {isEnrolled && (
            <div className="progress-summary">
              <h3>Your Progress</h3>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${enrollment.progress}%` }}>
                  {enrollment.progress}%
                </div>
              </div>
              <p>Status: <span className="status-badge">{enrollment.status}</span></p>
            </div>
          )}

          <div className="lessons-section">
            <h2>Lessons</h2>
            {course.lessons.length === 0 ? (
              <p>No lessons available yet.</p>
            ) : (
              <div className="lessons-list">
                {course.lessons.map((lesson, index) => {
                  const lessonId = index.toString();
                  const isCompleted = enrollment?.completedLessons.includes(lessonId);
                  
                  return (
                    <div key={index} className={`lesson-item ${isCompleted ? 'completed' : ''}`}>
                      <div className="lesson-content">
                        <h4>
                          {isEnrolled && (
                            <input
                              type="checkbox"
                              checked={isCompleted}
                              onChange={() => handleLessonToggle(index)}
                              className="lesson-checkbox"
                            />
                          )}
                          Lesson {index + 1}: {lesson.title}
                        </h4>
                        <p>{lesson.content}</p>
                        {lesson.videoUrl && (() => {
                          const thumbnailUrl = getVideoThumbnail(lesson.videoUrl, lesson.thumbnailUrl);
                          return (
                            <div className="video-container">
                              {thumbnailUrl ? (
                                <a 
                                  href={lesson.videoUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="video-thumbnail-link"
                                >
                                  <img 
                                    src={thumbnailUrl} 
                                    alt={`${lesson.title} thumbnail`}
                                    className="video-thumbnail"
                                    onError={(e) => {
                                      // Hide thumbnail and show fallback text link if image fails to load
                                      const container = e.target.closest('.video-container');
                                      if (container) {
                                        e.target.style.display = 'none';
                                        const fallbackLink = container.querySelector('.video-link-fallback');
                                        if (fallbackLink) {
                                          fallbackLink.style.display = 'inline-block';
                                        }
                                      }
                                    }}
                                  />
                                  <div className="video-play-overlay">
                                    <svg className="play-icon" viewBox="0 0 24 24" fill="white">
                                      <path d="M8 5v14l11-7z"/>
                                    </svg>
                                  </div>
                                </a>
                              ) : null}
                              {!thumbnailUrl && (
                                <a href={lesson.videoUrl} target="_blank" rel="noopener noreferrer" className="video-link">
                                  Watch Video →
                                </a>
                              )}
                              <a 
                                href={lesson.videoUrl} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="video-link video-link-fallback"
                                style={{ display: 'none' }}
                              >
                                Watch Video →
                              </a>
                            </div>
                          );
                        })()}
                        {lesson.duration && (
                          <span className="lesson-duration">{lesson.duration} min</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDetails;

