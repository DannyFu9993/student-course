import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { ADD_COURSE, GET_ALL_COURSES } from '../utils/graphql';

const AddCourse = () => {
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    section: '',
    semester: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [addCourse, { loading }] = useMutation(ADD_COURSE, {
    refetchQueries: [{ query: GET_ALL_COURSES }],
    onCompleted: () => {
      navigate('/courses');
    },
    onError: (error) => {
      setError(error.message);
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.courseCode || !formData.courseName || !formData.section || !formData.semester) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await addCourse({
        variables: formData,
      });
    } catch (err) {
      console.error('Add course error:', err);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Add New Course</h1>
        <p className="page-subtitle">Create a new course in the system</p>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="courseCode" className="form-label">
              Course Code *
            </label>
            <input
              type="text"
              id="courseCode"
              name="courseCode"
              className="form-input"
              value={formData.courseCode}
              onChange={handleChange}
              placeholder="e.g., COMP308"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseName" className="form-label">
              Course Name *
            </label>
            <input
              type="text"
              id="courseName"
              name="courseName"
              className="form-input"
              value={formData.courseName}
              onChange={handleChange}
              placeholder="e.g., Emerging Technologies"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="section" className="form-label">
                Section *
              </label>
              <input
                type="text"
                id="section"
                name="section"
                className="form-input"
                value={formData.section}
                onChange={handleChange}
                placeholder="e.g., 001"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="semester" className="form-label">
                Semester *
              </label>
              <select
                id="semester"
                name="semester"
                className="form-select"
                value={formData.semester}
                onChange={handleChange}
                required
              >
                <option value="">Select Semester</option>
                <option value="Fall 2024">Fall 2024</option>
                <option value="Winter 2025">Winter 2025</option>
                <option value="Summer 2025">Summer 2025</option>
                <option value="Fall 2025">Fall 2025</option>
                <option value="Winter 2026">Winter 2026</option>
              </select>
            </div>
          </div>

          <div className="btn-group">
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? 'Adding Course...' : 'Add Course'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;