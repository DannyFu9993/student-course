import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useNavigate, useParams } from 'react-router-dom';
import { GET_ALL_COURSES, UPDATE_COURSE, DELETE_COURSE } from '../utils/graphql';

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    section: '',
    semester: '',
  });
  const [error, setError] = useState('');

  const { loading: queryLoading, data } = useQuery(GET_ALL_COURSES);

  const [updateCourse, { loading: updateLoading }] = useMutation(UPDATE_COURSE, {
    refetchQueries: [{ query: GET_ALL_COURSES }],
    onCompleted: () => {
      navigate('/courses');
    },
    onError: (error) => {
      setError(error.message);
    },
  });

  const [deleteCourse, { loading: deleteLoading }] = useMutation(DELETE_COURSE, {
    refetchQueries: [{ query: GET_ALL_COURSES }],
    onCompleted: () => {
      navigate('/courses');
    },
    onError: (error) => {
      setError(error.message);
    },
  });

  useEffect(() => {
    if (data?.courses) {
      const course = data.courses.find((c) => c.id === id);
      if (course) {
        setFormData({
          courseCode: course.courseCode,
          courseName: course.courseName,
          section: course.section,
          semester: course.semester,
        });
      }
    }
  }, [data, id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateCourse({
        variables: {
          id,
          ...formData,
        },
      });
    } catch (err) {
      console.error('Update course error:', err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      try {
        await deleteCourse({
          variables: { id },
        });
      } catch (err) {
        console.error('Delete course error:', err);
      }
    }
  };

  if (queryLoading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading course...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Edit Course</h1>
        <p className="page-subtitle">Update course information</p>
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
              disabled={updateLoading}
            >
              {updateLoading ? 'Updating...' : 'Update Course'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="btn btn-danger"
              disabled={deleteLoading}
            >
              {deleteLoading ? 'Deleting...' : 'Delete Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCourse;