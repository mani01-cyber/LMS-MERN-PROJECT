import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to={user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'} className="navbar-brand">
          LMS
        </Link>
        <div className="navbar-menu">
          {user?.role === 'teacher' && (
            <>
              <Link to="/teacher/dashboard">Dashboard</Link>
              <Link to="/teacher/progress">Student Progress</Link>
              <Link to="/teacher/create-course">Create Course</Link>
            </>
          )}
          {user?.role === 'student' && (
            <>
              <Link to="/student/dashboard">Dashboard</Link>
              <Link to="/student/progress">My Progress</Link>
              <Link to="/student/planner">My Planner</Link>
            </>
          )}
          <span className="navbar-user">Hello, {user?.name}</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

