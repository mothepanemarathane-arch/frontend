// src/Dashboard.js - Updated with new colors, fonts, and icons
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, LineElement, PointElement } from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, LineElement, PointElement);

// Real black icons using SVG or text representations
const Icons = {
  search: '🔍',
  download: '⬇️',
  feedback: '💬',
  rating: '⭐',
  report: '📋',
  user: '👤',
  logout: '',
  dashboard: '📊',
  submit: '📝',
  add: '➕',
  delete: '🗑️',
  assign: '👨‍🏫',
  menu: '☰',
  chart: '📈',
  excel: '📊'
};

function Dashboard({ token, role, userFaculty }) {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [feedback, setFeedback] = useState({});
  const [ratings, setRatings] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  
  // PL Management States
  const [lecturers, setLecturers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showManagement, setShowManagement] = useState(false);
  const [newLecturer, setNewLecturer] = useState({ name: '', email: '', faculty: userFaculty });
  const [newCourse, setNewCourse] = useState({ name: '', code: '', faculty: userFaculty });
  const [assignment, setAssignment] = useState({ lecturer_id: '', course_id: '' });

  useEffect(() => {
    fetchData();
    if (role === 'pl') {
      fetchPLData();
    }
  }, []);

  useEffect(() => {
    // Filter reports by faculty
    if (reports.length > 0 && userFaculty) {
      const filtered = reports.filter(report => 
        report.faculty === userFaculty || 
        report.lecturer_faculty === userFaculty ||
        !report.faculty // Keep reports without faculty assigned for backward compatibility
      );
      setFilteredReports(filtered);
    } else {
      setFilteredReports(reports);
    }
  }, [reports, userFaculty]);

  const fetchData = async (url = '/api/reports/view') => {
    try {
      const res = await axios.get(`http://localhost:5000${url}`, { 
        headers: { Authorization: token },
        params: role !== 'admin' ? { faculty: userFaculty } : {}
      });
      setReports(res.data);
    } catch (err) {
      alert('Failed to load');
    }
  };

  // PL Management Functions
  const fetchPLData = async () => {
    try {
      const [lecturersRes, coursesRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/lecturers`, { 
          headers: { Authorization: token },
          params: { faculty: userFaculty }
        }),
        axios.get(`http://localhost:5000/api/courses`, { 
          headers: { Authorization: token },
          params: { faculty: userFaculty }
        })
      ]);
      setLecturers(lecturersRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      alert('Failed to load management data');
    }
  };

  const addLecturer = async () => {
    if (!newLecturer.name || !newLecturer.email) {
      alert('Please fill all fields');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/lecturers', 
        newLecturer, 
        { headers: { Authorization: token } }
      );
      alert('Lecturer added successfully');
      setNewLecturer({ name: '', email: '', faculty: userFaculty });
      fetchPLData();
    } catch (err) {
      alert('Failed to add lecturer');
    }
  };

  const deleteLecturer = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lecturer?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/lecturers/${id}`, 
        { headers: { Authorization: token } }
      );
      alert('Lecturer deleted successfully');
      fetchPLData();
    } catch (err) {
      alert('Failed to delete lecturer');
    }
  };

  const addCourse = async () => {
    if (!newCourse.name || !newCourse.code) {
      alert('Please fill all fields');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/courses', 
        newCourse, 
        { headers: { Authorization: token } }
      );
      alert('Course added successfully');
      setNewCourse({ name: '', code: '', faculty: userFaculty });
      fetchPLData();
    } catch (err) {
      alert('Failed to add course');
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`, 
        { headers: { Authorization: token } }
      );
      alert('Course deleted successfully');
      fetchPLData();
    } catch (err) {
      alert('Failed to delete course');
    }
  };

  const assignLecturerToCourse = async () => {
    if (!assignment.lecturer_id || !assignment.course_id) {
      alert('Please select both lecturer and course');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/assignments', 
        assignment, 
        { headers: { Authorization: token } }
      );
      alert('Lecturer assigned to course successfully');
      setAssignment({ lecturer_id: '', course_id: '' });
      fetchPLData();
    } catch (err) {
      alert('Failed to assign lecturer to course');
    }
  };

  // PL Report Deletion Function
  const deleteReport = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report? This action cannot be undone.')) return;
    try {
      await axios.delete(`http://localhost:5000/api/reports/${id}`, 
        { headers: { Authorization: token } }
      );
      alert('Report deleted successfully');
      fetchData(); // Refresh the reports list
    } catch (err) {
      alert('Failed to delete report');
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      fetchData(`/api/reports/search?query=${encodeURIComponent(searchQuery)}&faculty=${userFaculty}`);
    } else {
      fetchData();
    }
  };

  const handleFeedback = async (id) => {
    if (role !== 'prl') return;
    try {
      await axios.put(`http://localhost:5000/api/reports/feedback/${id}`, 
        { feedback: feedback[id] }, 
        { headers: { Authorization: token } }
      );
      alert('Feedback added');
      fetchData();
    } catch (err) {
      alert('Failed to add feedback');
    }
  };

  const handleRate = async (id) => {
    if (!ratings[id] || ratings[id] < 1 || ratings[id] > 5) {
      alert('Please enter a rating between 1 and 5');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/rate', 
        { report_id: id, rating: parseInt(ratings[id]) }, 
        { headers: { Authorization: token } }
      );
      alert('Rated successfully');
      fetchData();
    } catch (err) {
      alert('Failed to rate');
    }
  };

  const downloadExcel = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/download/${id}`, 
        { 
          headers: { 
            Authorization: token,
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          }, 
          responseType: 'blob' 
        }
      );
      
      // Create blob with proper MIME type
      const blob = new Blob([res.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from content-disposition header or use default
      const contentDisposition = res.headers['content-disposition'];
      let filename = `report_${id}.xlsx`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch.length === 2) {
          filename = filenameMatch[1];
        }
      }
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Download failed');
    }
  };

  // Role-specific chart configurations - using filteredReports
  const getChartData = () => {
    const displayData = filteredReports.length > 0 ? filteredReports : reports;

    switch(role) {
      case 'student':
        return {
          type: 'pie',
          data: {
            labels: displayData.map(r => r.course_name || 'Unknown'),
            datasets: [{
              data: displayData.map(r => r.actual_students || 0),
              backgroundColor: [
                '#2E8B57', '#acc98cff', '#FF6347', '#d7ee93ff', 
                '#20B2AA', '#FFD700', '#FF69B4', '#1E90FF'
              ],
              borderWidth: 2,
              borderColor: '#fff'
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'bottom' },
              title: { display: true, text: 'Student Attendance Distribution' }
            }
          }
        };

      case 'lecturer':
        return {
          type: 'bar',
          data: {
            labels: displayData.map(r => r.course_name || 'Unknown'),
            datasets: [
              {
                label: 'Actual Students',
                data: displayData.map(r => r.actual_students || 0),
                backgroundColor: 'rgba(193, 236, 127, 0.8)',
                borderColor: 'rgba(145, 229, 136, 1)',
                borderWidth: 2
              },
              {
                label: 'Registered Students',
                data: displayData.map(r => r.total_registered_students || 0),
                backgroundColor: 'rgba(70, 130, 180, 0.8)',
                borderColor: 'rgba(70, 130, 180, 1)',
                borderWidth: 2
              }
            ]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'top' },
              title: { display: true, text: 'Class Attendance Overview' }
            }
          }
        };

      case 'prl':
        return {
          type: 'line',
          data: {
            labels: displayData.map(r => r.course_name || 'Unknown'),
            datasets: [
              {
                label: 'Attendance Rate (%)',
                data: displayData.map(r => {
                  const total = r.total_registered_students || 1;
                  const actual = r.actual_students || 0;
                  return Math.round((actual / total) * 100);
                }),
                borderColor: 'rgba(146, 90, 101, 1)',
                backgroundColor: 'rgba(220, 20, 60, 0.2)',
                borderWidth: 3,
                tension: 0.1,
                fill: true
              },
              {
                label: 'Average Rating',
                data: displayData.map(r => r.rating || 0),
                borderColor: 'rgba(30, 144, 255, 1)',
                backgroundColor: 'rgba(30, 144, 255, 0.2)',
                borderWidth: 3,
                tension: 0.1,
                fill: true
              }
            ]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'top' },
              title: { display: true, text: 'Performance Monitoring' }
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100
              }
            }
          }
        };

      case 'pl':
        return {
          type: 'doughnut',
          data: {
            labels: displayData.map(r => r.course_name || 'Unknown'),
            datasets: [{
              data: displayData.map(r => r.actual_students || 0),
              backgroundColor: [
                '#4682B4', '#32CD32', '#FF4500', '#8A2BE2',
                '#00CED1', '#FFD700', '#DA70D6', '#00BFFF'
              ],
              borderWidth: 3,
              borderColor: '#fff',
              hoverOffset: 15
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'bottom' },
              title: { display: true, text: 'Program Overview' }
            }
          }
        };

      default:
        return null;
    }
  };

  const chartConfig = getChartData();

  const renderChart = () => {
    if (!chartConfig || filteredReports.length === 0) return null;

    const chartProps = {
      data: chartConfig.data,
      options: chartConfig.options,
      style: { height: '250px', width: '250px', margin: '10px auto' }
    };

    switch(chartConfig.type) {
      case 'pie': return <Pie {...chartProps} />;
      case 'bar': return <Bar {...chartProps} />;
      case 'line': return <Line {...chartProps} />;
      case 'doughnut': return <Doughnut {...chartProps} />;
      default: return null;
    }
  };

  return (
    <div className="dashboard-container d-flex">
      
      {/* Vertical Sidebar Navigation */}
      <div className="sidebar bg-white border-end p-3 d-flex flex-column justify-content-between" style={{ width: "220px", minHeight: "100vh" }}>
        <div>
          <h4 className="sidebar-title">{Icons.menu} Menu</h4>
          <ul className="nav flex-column mt-3">
            <li className="nav-item mb-2">{Icons.report} Reports</li>
            {role === 'lecturer' && (
              <li className="nav-item mb-2">
                <a href="/report" className="nav-link p-0">
                  {Icons.submit} Submit Report
                </a>
              </li>
            )}
            {role === 'pl' && (
              <li className="nav-item mb-2" onClick={() => setShowManagement(!showManagement)}>
                {Icons.assign} {showManagement ? 'Hide Management' : 'Management'}
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="content flex-grow-1 p-4">
        <h2 className="dashboard-title">
           DASHBOARD
        </h2>

        {/* PL Management Section */}
        {role === 'pl' && showManagement && (
          <div className="mb-4">
            <div className="management-section p-3 border rounded">
              <marquee><h4>Program Leader Management</h4></marquee>
              
              {/* Add Lecturer */}
              <div className="row mb-6">
                <div className="col-md-7">
                  <h5>Add Lecturer</h5>
                  <input
                    type="text"
                    placeholder="Lecturer Name"
                    value={newLecturer.name}
                    onChange={(e) => setNewLecturer({...newLecturer, name: e.target.value})}
                    className="form-control mb-2"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newLecturer.email}
                    onChange={(e) => setNewLecturer({...newLecturer, email: e.target.value})}
                    className="form-control mb-2"
                  />
                  <button onClick={addLecturer} className="btn btn-success">
                    {Icons.add} Add Lecturer
                  </button>
                </div>

                {/* Add Course */}
                <div className="col-md-7">
                  <h5>Add Course</h5>
                  <input
                    type="text"
                    placeholder="Course Name"
                    value={newCourse.name}
                    onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
                    className="form-control mb-2"
                  />
                  <input
                    type="text"
                    placeholder="Course Code"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({...newCourse, code: e.target.value})}
                    className="form-control mb-2"
                  />
                  <button onClick={addCourse} className="btn btn-success">
                    {Icons.add} Add Course
                  </button>
                </div>

                {/* Assign Lecturer to Course */}
                <div className="col-md-7">
                  <h5>Assign Lecturer</h5>
                  <select
                    value={assignment.lecturer_id}
                    onChange={(e) => setAssignment({...assignment, lecturer_id: e.target.value})}
                    className="form-control mb-2"
                  >
                    <option value="">Select Lecturer</option>
                    {lecturers.map(lecturer => (
                      <option key={lecturer.id} value={lecturer.id}>
                        {lecturer.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={assignment.course_id}
                    onChange={(e) => setAssignment({...assignment, course_id: e.target.value})}
                    className="form-control mb-2"
                  >
                    <option value="">Select Course</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>
                        {course.name} ({course.code})
                      </option>
                    ))}
                  </select>
                  <button onClick={assignLecturerToCourse} className="btn btn-primary">
                    {Icons.assign} Assign Lecturer
                  </button>
                </div>
              </div>

              {/* Lecturers List */}
              <div className="row">
                <div className="col-md-7">
                  <h5>Lecturers</h5>
                  {lecturers.map(lecturer => (
                    <div key={lecturer.id} className="d-flex justify-content-between align-items-center p-2 border">
                      <span>{lecturer.name} ({lecturer.email})</span>
                      <button 
                        onClick={() => deleteLecturer(lecturer.id)} 
                        className="btn btn-danger btn-sm"
                      >
                        {Icons.delete}
                      </button>
                    </div>
                  ))}
                </div>

                {/* Courses List */}
                <div className="col-md-7">
                  <h5>Courses</h5>
                  {courses.map(course => (
                    <div key={course.id} className="d-flex justify-content-between align-items-center p-2 border">
                      <span>{course.name} ({course.code})</span>
                      <button 
                        onClick={() => deleteCourse(course.id)} 
                        className="btn btn-danger btn-sm"
                      >
                        {Icons.delete}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Section */}
        <div className="search-section my-3">
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Search by course name or week..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control"
            />
            <button onClick={handleSearch} className="btn btn-search">
              {Icons.search}
            </button>
            <button onClick={() => { setSearchQuery(''); fetchData(); }} className="btn btn-clear">
              Clear
            </button>
          </div>
        </div>

        {/* Charts */}
        {filteredReports.length > 0 && (
          <div className="chart-container text-center">
            {renderChart()}
          </div>
        )}

        {/* Reports as Cards */}
        <div className="row mt-4">
          {filteredReports.length === 0 ? (
            <div className="col-12 text-center text-muted">No reports found for your faculty</div>
          ) : (
            filteredReports.map(report => (
              <div className="col-md-4 mb-3" key={report.id}>
                <div className="card h-100 shadow-sm report-card">
                  <div className="card-body">
                    <h5 className="card-title">{report.course_name}</h5>
                    <p><strong>Week:</strong> {report.week_of_reporting}</p>
                    <p><strong>Lecturer:</strong> {report.lecturer_name}</p>
                    <p><strong>Faculty:</strong> {report.faculty || 'N/A'}</p>
                    <p><strong>Feedback:</strong> {report.feedback || 'None'}</p>
                    <p><strong>Rating:</strong> {report.rating ? `${report.rating}/5` : 'Not rated'}</p>
                    
                    <div className="d-flex flex-column">
                      {role === 'prl' && (
                        <>
                          <input 
                            type="text" 
                            placeholder="Add feedback..."
                            onChange={(e) => setFeedback({ ...feedback, [report.id]: e.target.value })}
                            className="form-control mb-2"
                          />
                          <button 
                            onClick={() => handleFeedback(report.id)} 
                            className="btn btn-feedback mb-2"
                          >
                            {Icons.feedback} Feedback
                          </button>
                        </>
                      )}
                      <div className="input-group input-group-sm mb-2">
                        <input 
                          type="number" min="1" max="5" placeholder="1-5"
                          onChange={(e) => setRatings({ ...ratings, [report.id]: e.target.value })}
                          className="form-control"
                        />
                        <button 
                          onClick={() => handleRate(report.id)} 
                          className="btn btn-rating"
                        >
                          {Icons.rating}
                        </button>
                      </div>
                      <button 
                        onClick={() => downloadExcel(report.id)} 
                        className="btn btn-excel mb-2"
                      >
                        {Icons.download} Excel
                      </button>
                      {role === 'pl' && (
                        <button 
                          onClick={() => deleteReport(report.id)} 
                          className="btn btn-delete"
                        >
                          {Icons.delete} Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;