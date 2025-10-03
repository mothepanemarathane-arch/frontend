// src/App.js - Updated with faculty support
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Auth from './Auth';
import ReportForm from './ReportForm';
import Dashboard from './Dashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Icons
const Icons = {
  logo: '',
  logout: '🚪'
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));
  const [faculty, setFaculty] = useState(localStorage.getItem('faculty'));

  const handleLogin = (newToken, newRole, newFaculty) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', newRole);
    localStorage.setItem('faculty', newFaculty);
    setToken(newToken);
    setRole(newRole);
    setFaculty(newFaculty);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    setFaculty(null);
  };

  return (
    <Router>
      <div className="container-fluid p-0">
        <nav className="navbar navbar-light bg-white shadow-sm">
          <div className="container">
            <span className="navbar-brand d-flex align-items-center">
              <marquee>Limkokwing University Reporting System</marquee>
              {role && <span className="role-badge ms-2">{role.toUpperCase()}</span>}
              {faculty && <span className="faculty-badge ms-2">{faculty}</span>}
            </span>
            {token && (
              <button className="btn btn-danger" onClick={handleLogout}>
                <span className="icon">{Icons.logout}</span>Logout
              </button>
            )}
          </div>
        </nav>
        <Routes>
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          {token && role === 'lecturer' && <Route path="/report" element={<ReportForm token={token} />} />}
          {token && <Route path="/dashboard" element={<Dashboard token={token} role={role} userFaculty={faculty} />} />}
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/auth"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;