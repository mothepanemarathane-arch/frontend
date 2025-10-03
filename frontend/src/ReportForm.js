// src/components/ReportForm.js - Updated with icons
import React, { useState } from 'react';
import axios from 'axios';

// Icons
const Icons = {
  
};

function ReportForm({ token }) {
  const [formData, setFormData] = useState({
    faculty_name: '', class_name: '', week_of_reporting: '', date_of_lecture: '',
    course_name: '', course_code: '', lecturer_name: '', actual_students: '',
    total_registered_students: '', venue: '', scheduled_time: '', topic_taught: '',
    learning_outcomes: '', recommendations: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reports/submit', formData, { headers: { Authorization: token } });
      alert('Submitted successfully!');
      // Clear form
      setFormData({
        faculty_name: '', class_name: '', week_of_reporting: '', date_of_lecture: '',
        course_name: '', course_code: '', lecturer_name: '', actual_students: '',
        total_registered_students: '', venue: '', scheduled_time: '', topic_taught: '',
        learning_outcomes: '', recommendations: ''
      });
    } catch (err) {
      alert('Submission failed');
    }
  };

  return (
    <div className="card mt-4">
      <div className="card-body">
        <h2 className="card-title">
          <span className="icon">{Icons.submit}</span>
          Submit Report
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label><span className="icon">{Icons.faculty}</span>Faculty Name</label>
                <input name="faculty_name" type="text" className="form-control" value={formData.faculty_name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.class}</span>Class Name</label>
                <input name="class_name" type="text" className="form-control" value={formData.class_name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.week}</span>Week of Reporting</label>
                <input name="week_of_reporting" type="number" className="form-control" value={formData.week_of_reporting} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.date}</span>Date of Lecture</label>
                <input name="date_of_lecture" type="date" className="form-control" value={formData.date_of_lecture} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.course}</span>Course Name</label>
                <input name="course_name" type="text" className="form-control" value={formData.course_name} onChange={handleChange} required />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label><span className="icon">{Icons.code}</span>Course Code</label>
                <input name="course_code" type="text" className="form-control" value={formData.course_code} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.lecturer}</span>Lecturer Name</label>
                <input name="lecturer_name" type="text" className="form-control" value={formData.lecturer_name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.students}</span>Actual Students Present</label>
                <input name="actual_students" type="number" className="form-control" value={formData.actual_students} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.students}</span>Total Registered Students</label>
                <input name="total_registered_students" type="number" className="form-control" value={formData.total_registered_students} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label><span className="icon">{Icons.venue}</span>Venue</label>
                <input name="venue" type="text" className="form-control" value={formData.venue} onChange={handleChange} required />
              </div>
            </div>
          </div>
          <div className="form-group">
            <label><span className="icon">{Icons.time}</span>Scheduled Time</label>
            <input name="scheduled_time" type="time" className="form-control" value={formData.scheduled_time} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label><span className="icon">{Icons.topic}</span>Topic Taught</label>
            <textarea name="topic_taught" className="form-control" value={formData.topic_taught} onChange={handleChange} rows="3" required />
          </div>
          <div className="form-group">
            <label><span className="icon">{Icons.outcomes}</span>Learning Outcomes</label>
            <textarea name="learning_outcomes" className="form-control" value={formData.learning_outcomes} onChange={handleChange} rows="3" required />
          </div>
          <div className="form-group">
            <label><span className="icon">{Icons.recommendations}</span>Recommendations</label>
            <textarea name="recommendations" className="form-control" value={formData.recommendations} onChange={handleChange} rows="3" required />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            <span className="icon">{Icons.submit}</span>Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportForm;