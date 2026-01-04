import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './Progress.css';

const StudentProgress = () => {
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await axios.get('/api/progress/student/my-progress');
      setProgressData(res.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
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
        <div className="progress-header">
          <h1>My Learning Progress</h1>
        </div>

        {progressData.length === 0 ? (
          <div className="empty-state">
            <h2>No enrolled courses yet</h2>
            <p>Enroll in courses to track your progress!</p>
            <Link to="/student/dashboard" className="btn btn-primary">
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="progress-grid">
            {progressData.map((item) => (
              <div key={item.enrollment} className="progress-card">
                <div className="progress-card-header">
                  <h3>{item.course.title}</h3>
                  <span className={`status-badge status-${item.status}`}>
                    {item.status.replace('-', ' ')}
                  </span>
                </div>
                <p className="progress-instructor">By: {item.course.instructor?.name}</p>
                <div className="progress-stats">
                  <div className="stat-item">
                    <span className="stat-label">Progress</span>
                    <span className="stat-value">{item.progress}%</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Lessons Completed</span>
                    <span className="stat-value">
                      {item.completedLessons} / {item.totalLessons}
                    </span>
                  </div>
                </div>
                <div className="progress-bar-container">
                  <div
                    className="progress-bar"
                    style={{ width: `${item.progress}%` }}
                  >
                    {item.progress}%
                  </div>
                </div>
                <Link
                  to={`/courses/${item.course._id}`}
                  className="btn btn-primary btn-block"
                >
                  Continue Learning
                </Link>
                <p className="progress-date">
                  Enrolled: {new Date(item.enrolledAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default StudentProgress;

