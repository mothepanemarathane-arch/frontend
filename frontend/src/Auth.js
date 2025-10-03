// src/components/Auth.js - Updated with faculty support
import React, { useState } from 'react';
import axios from 'axios';

// Icons
const Icons = {
  login: '',
  register: '',
  user: '',
  password: '',
  role: '',
  faculty: '',
  switch: ''
};

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [faculty, setFaculty] = useState('ICT');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
        onLogin(res.data.token, res.data.role, res.data.faculty);
        window.location.href = '/dashboard';
      } else {
        await axios.post('http://localhost:5000/api/auth/register', { 
          username, 
          password, 
          role, 
          faculty_name: faculty 
        });
        alert('Registered! Switch to login.');
        setIsLogin(true);
      }
    } catch (err) {
      alert('Failed');
    }
  };

  return (
    <div className="card mt-4">
      <div className="card-body">
        <h2 className="card-title">
          <span className="icon">{isLogin ? Icons.login : Icons.register}</span>
          {isLogin ? 'Login' : 'Register'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><span className="icon">{Icons.user}</span>Username</label>
            <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label><span className="icon">{Icons.password}</span>Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {!isLogin && (
            <>
              <div className="form-group">
                <label><span className="icon">{Icons.role}</span>Role</label>
                <select className="form-control" value={role} onChange={(e) => setRole(e.target.value)} required>
                  <option value="student">Student</option>
                  <option value="lecturer">Lecturer</option>
                  <option value="prl">P.R.L</option>
                  <option value="pl">Principal Lecturer</option>
                </select>
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.faculty}</span>Faculty</label>
                <select className="form-control" value={faculty} onChange={(e) => setFaculty(e.target.value)} required>
                  <option value="ICT">FABE</option>
                  <option value="FICT">FICT</option>
                  <option value="Business">Business</option>
                  <option value="Engineering">FDI</option>
                  <option value="Science">Fashion</option>
                </select>
              </div>
            </>
          )}
          <button type="submit" className="btn btn-primary btn-block">
            <span className="icon">{isLogin ? Icons.login : Icons.register}</span>
            {isLogin ? 'Sign in' : 'Sign up'}
          </button>
        </form>
        <button onClick={() => setIsLogin(!isLogin)} className="btn btn-link btn-block">
          <span className="icon">{Icons.switch}</span>
          {isLogin ? 'Registartion Here ' : 'Already registered? Login'}
        </button>
      </div>
    </div>
  );
}

export default Auth;