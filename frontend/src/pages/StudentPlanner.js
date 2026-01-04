import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './StudentPlanner.css';

const StudentPlanner = () => {
  const [planner, setPlanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tasks');

  // Form states
  const [taskForm, setTaskForm] = useState({ title: '', description: '', dueDate: '' });
  const [eventForm, setEventForm] = useState({ title: '', description: '', eventDate: '' });
  const [goalForm, setGoalForm] = useState({ title: '', description: '', targetDate: '' });
  const [documentForm, setDocumentForm] = useState({ title: '', description: '', file: null });

  useEffect(() => {
    fetchPlanner();
  }, []);

  const fetchPlanner = async () => {
    try {
      const res = await axios.get('/api/planner');
      setPlanner(res.data);
    } catch (error) {
      console.error('Error fetching planner:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/planner/tasks', {
        ...taskForm,
        dueDate: taskForm.dueDate || undefined,
      });
      setPlanner(res.data);
      setTaskForm({ title: '', description: '', dueDate: '' });
    } catch (error) {
      alert('Error adding task');
    }
  };

  const handleToggleTask = async (taskId, completed) => {
    try {
      await axios.put(`/api/planner/tasks/${taskId}`, { completed: !completed });
      fetchPlanner();
    } catch (error) {
      alert('Error updating task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`/api/planner/tasks/${taskId}`);
        fetchPlanner();
      } catch (error) {
        alert('Error deleting task');
      }
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/planner/events', {
        ...eventForm,
        eventDate: eventForm.eventDate || undefined,
      });
      setPlanner(res.data);
      setEventForm({ title: '', description: '', eventDate: '' });
    } catch (error) {
      alert('Error adding event');
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await axios.delete(`/api/planner/events/${eventId}`);
        fetchPlanner();
      } catch (error) {
        alert('Error deleting event');
      }
    }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/planner/goals', {
        ...goalForm,
        targetDate: goalForm.targetDate || undefined,
      });
      setPlanner(res.data);
      setGoalForm({ title: '', description: '', targetDate: '' });
    } catch (error) {
      alert('Error adding goal');
    }
  };

  const handleToggleGoal = async (goalId, completed) => {
    try {
      await axios.put(`/api/planner/goals/${goalId}`, { completed: !completed });
      fetchPlanner();
    } catch (error) {
      alert('Error updating goal');
    }
  };

  const handleDeleteGoal = async (goalId) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      try {
        await axios.delete(`/api/planner/goals/${goalId}`);
        fetchPlanner();
      } catch (error) {
        alert('Error deleting goal');
      }
    }
  };

  const handleFileChange = (e) => {
    setDocumentForm({ ...documentForm, file: e.target.files[0] });
  };

  const handleUploadDocument = async (e) => {
    e.preventDefault();
    if (!documentForm.file) {
      alert('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('document', documentForm.file);
    formData.append('title', documentForm.title || documentForm.file.name);
    formData.append('description', documentForm.description);

    try {
      const res = await axios.post('/api/planner/documents', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setPlanner(res.data);
      setDocumentForm({ title: '', description: '', file: null });
      document.getElementById('document-file').value = '';
    } catch (error) {
      alert('Error uploading document');
    }
  };

  const handleDownloadDocument = (document) => {
    window.open(`/api/planner/documents/${document._id}/file`, '_blank');
  };

  const handleDeleteDocument = async (documentId) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await axios.delete(`/api/planner/documents/${documentId}`);
        fetchPlanner();
      } catch (error) {
        alert('Error deleting document');
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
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
        <div className="planner-header">
          <h1>My Planner</h1>
        </div>

        <div className="planner-tabs">
          <button
            className={activeTab === 'tasks' ? 'active' : ''}
            onClick={() => setActiveTab('tasks')}
          >
            Tasks
          </button>
          <button
            className={activeTab === 'events' ? 'active' : ''}
            onClick={() => setActiveTab('events')}
          >
            Events
          </button>
          <button
            className={activeTab === 'goals' ? 'active' : ''}
            onClick={() => setActiveTab('goals')}
          >
            Goals
          </button>
          <button
            className={activeTab === 'documents' ? 'active' : ''}
            onClick={() => setActiveTab('documents')}
          >
            Documents
          </button>
        </div>

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="planner-section">
            <div className="section-form">
              <h2>Add Task</h2>
              <form onSubmit={handleAddTask}>
                <div className="form-group">
                  <label>Task Title *</label>
                  <input
                    type="text"
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Add Task
                </button>
              </form>
            </div>

            <div className="section-list">
              <h2>My Tasks</h2>
              {planner?.tasks.length === 0 ? (
                <p className="empty-message">No tasks yet. Add one above!</p>
              ) : (
                <div className="items-list">
                  {planner?.tasks.map((task) => (
                    <div key={task._id} className={`item-card ${task.completed ? 'completed' : ''}`}>
                      <div className="item-content">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggleTask(task._id, task.completed)}
                          className="item-checkbox"
                        />
                        <div className="item-details">
                          <h3>{task.title}</h3>
                          {task.description && <p>{task.description}</p>}
                          {task.dueDate && (
                            <span className="item-date">Due: {formatDate(task.dueDate)}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTask(task._id)}
                        className="btn-delete"
                        title="Delete task"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="planner-section">
            <div className="section-form">
              <h2>Add Event</h2>
              <form onSubmit={handleAddEvent}>
                <div className="form-group">
                  <label>Event Title *</label>
                  <input
                    type="text"
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Event Date *</label>
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Add Event
                </button>
              </form>
            </div>

            <div className="section-list">
              <h2>My Events</h2>
              {planner?.events.length === 0 ? (
                <p className="empty-message">No events yet. Add one above!</p>
              ) : (
                <div className="items-list">
                  {planner?.events
                    .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate))
                    .map((event) => (
                      <div key={event._id} className="item-card event-card">
                        <div className="item-content">
                          <div className="item-details">
                            <h3>{event.title}</h3>
                            {event.description && <p>{event.description}</p>}
                            <span className="item-date event-date">
                              {formatDate(event.eventDate)}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteEvent(event._id)}
                          className="btn-delete"
                          title="Delete event"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <div className="planner-section">
            <div className="section-form">
              <h2>Add Goal</h2>
              <form onSubmit={handleAddGoal}>
                <div className="form-group">
                  <label>Goal Title *</label>
                  <input
                    type="text"
                    value={goalForm.title}
                    onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={goalForm.description}
                    onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Target Date</label>
                  <input
                    type="date"
                    value={goalForm.targetDate}
                    onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Add Goal
                </button>
              </form>
            </div>

            <div className="section-list">
              <h2>My Goals</h2>
              {planner?.goals.length === 0 ? (
                <p className="empty-message">No goals yet. Add one above!</p>
              ) : (
                <div className="items-list">
                  {planner?.goals.map((goal) => (
                    <div key={goal._id} className={`item-card ${goal.completed ? 'completed' : ''}`}>
                      <div className="item-content">
                        <input
                          type="checkbox"
                          checked={goal.completed}
                          onChange={() => handleToggleGoal(goal._id, goal.completed)}
                          className="item-checkbox"
                        />
                        <div className="item-details">
                          <h3>{goal.title}</h3>
                          {goal.description && <p>{goal.description}</p>}
                          {goal.targetDate && (
                            <span className="item-date">Target: {formatDate(goal.targetDate)}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteGoal(goal._id)}
                        className="btn-delete"
                        title="Delete goal"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="planner-section">
            <div className="section-form">
              <h2>Upload Document</h2>
              <form onSubmit={handleUploadDocument}>
                <div className="form-group">
                  <label>Document Title</label>
                  <input
                    type="text"
                    value={documentForm.title}
                    onChange={(e) => setDocumentForm({ ...documentForm, title: e.target.value })}
                    placeholder="Leave empty to use file name"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={documentForm.description}
                    onChange={(e) => setDocumentForm({ ...documentForm, description: e.target.value })}
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>File (PDF or Image) *</label>
                  <input
                    id="document-file"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.gif"
                    onChange={handleFileChange}
                    required
                  />
                  <small className="form-help-text">Max file size: 10MB</small>
                </div>
                <button type="submit" className="btn btn-primary">
                  Upload Document
                </button>
              </form>
            </div>

            <div className="section-list">
              <h2>My Documents</h2>
              {planner?.documents.length === 0 ? (
                <p className="empty-message">No documents yet. Upload one above!</p>
              ) : (
                <div className="documents-grid">
                  {planner?.documents.map((doc) => (
                    <div key={doc._id} className="document-card">
                      <div className="document-icon">
                        {doc.fileType === 'pdf' ? '📄' : '🖼️'}
                      </div>
                      <div className="document-info">
                        <h3>{doc.title}</h3>
                        {doc.description && <p>{doc.description}</p>}
                        <span className="document-meta">
                          {doc.fileType.toUpperCase()} • {formatDate(doc.uploadedAt)}
                        </span>
                      </div>
                      <div className="document-actions">
                        <button
                          onClick={() => handleDownloadDocument(doc)}
                          className="btn btn-secondary btn-sm"
                          title="View/Download"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteDocument(doc._id)}
                          className="btn btn-danger btn-sm"
                          title="Delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default StudentPlanner;

