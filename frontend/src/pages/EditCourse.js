import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './CourseForm.css';

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    duration: 0,
    price: 0,
  });
  const [lessons, setLessons] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchCourse = useCallback(async () => {
    try {
      const res = await axios.get(`/api/courses/${id}`);
      setFormData({
        title: res.data.title,
        description: res.data.description,
        category: res.data.category || 'General',
        duration: res.data.duration || 0,
        price: res.data.price || 0,
      });
      setLessons(res.data.lessons.length > 0 ? res.data.lessons.map(lesson => ({ ...lesson, thumbnailUrl: lesson.thumbnailUrl || '' })) : [{ title: '', content: '', videoUrl: '', thumbnailUrl: '', duration: 0 }]);
    } catch (error) {
      setError('Error fetching course');
    } finally {
      setFetching(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLessonChange = (index, field, value) => {
    const newLessons = [...lessons];
    newLessons[index][field] = value;
    setLessons(newLessons);
  };

  const addLesson = () => {
    setLessons([...lessons, { title: '', content: '', videoUrl: '', thumbnailUrl: '', duration: 0 }]);
  };

  const removeLesson = (index) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const lessonsData = lessons.filter(lesson => lesson.title.trim() !== '');

    try {
      await axios.put(`/api/courses/${id}`, {
        ...formData,
        lessons: lessonsData,
      });
      navigate(`/courses/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating course');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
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
        <div className="course-form-container">
          <h1>Edit Course</h1>
          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label>Course Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option value="General">General</option>
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Business">Business</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Duration (hours)</label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="lessons-section">
              <div className="section-header">
                <h2>Lessons</h2>
                <button type="button" onClick={addLesson} className="btn btn-secondary">
                  Add Lesson
                </button>
              </div>

              {lessons.map((lesson, index) => (
                <div key={index} className="lesson-form-item">
                  <div className="lesson-form-header">
                    <h3>Lesson {index + 1}</h3>
                    {lessons.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLesson(index)}
                        className="btn btn-danger btn-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="form-group">
                    <label>Lesson Title</label>
                    <input
                      type="text"
                      value={lesson.title || ''}
                      onChange={(e) => handleLessonChange(index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Content</label>
                    <textarea
                      value={lesson.content || ''}
                      onChange={(e) => handleLessonChange(index, 'content', e.target.value)}
                      rows="4"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Video URL (optional)</label>
                      <input
                        type="url"
                        value={lesson.videoUrl || ''}
                        onChange={(e) => handleLessonChange(index, 'videoUrl', e.target.value)}
                        placeholder="https://youtube.com/watch?v=... or https://youtu.be/..."
                      />
                      <small className="form-help-text">YouTube thumbnails are automatically generated. You can add a custom thumbnail URL below if needed.</small>
                    </div>
                    <div className="form-group">
                      <label>Custom Thumbnail URL (optional)</label>
                      <input
                        type="url"
                        value={lesson.thumbnailUrl || ''}
                        onChange={(e) => handleLessonChange(index, 'thumbnailUrl', e.target.value)}
                        placeholder="Leave empty to auto-generate from video URL"
                      />
                      <small className="form-help-text">Only use this if you want to override the auto-generated thumbnail</small>
                    </div>
                    <div className="form-group">
                      <label>Duration (minutes)</label>
                      <input
                        type="number"
                        value={lesson.duration || 0}
                        onChange={(e) => handleLessonChange(index, 'duration', parseInt(e.target.value) || 0)}
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                {loading ? 'Updating...' : 'Update Course'}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/courses/${id}`)}
                className="btn btn-secondary btn-large"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditCourse;

