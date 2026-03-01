import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Link } from 'react-router-dom';
import { GET_STUDENT_COURSES, DROP_COURSE } from '../utils/graphql';
import { useAuth } from '../utils/AuthContext';

const MyCourses = () => {
  const { user } = useAuth();
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { loading, error, data, refetch } = useQuery(GET_STUDENT_COURSES, {
    variables: { studentId: user?.id },
    skip: !user?.id,
  });

  const [dropCourse] = useMutation(DROP_COURSE, {
    onCompleted: () => {
      setSuccessMessage('Successfully dropped course!');
      setTimeout(() => setSuccessMessage(''), 3000);
      refetch();
    },
    onError: (error) => {
      setErrorMessage(error.message);
      setTimeout(() => setErrorMessage(''), 3000);
    },
  });

  const handleDropCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to drop this course?')) {
      try {
        await dropCourse({
          variables: {
            studentId: user.id,
            courseId: courseId,
          },
        });
      } catch (err) {
        console.error('Drop course error:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">
          Error loading courses: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">My Courses</h1>
        <p className="page-subtitle">
          Courses you are currently enrolled in
        </p>
      </div>

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      {errorMessage && (
        <div className="alert alert-error">{errorMessage}</div>
      )}

      {!data?.studentCourses || data.studentCourses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📖</div>
          <h3 className="empty-state-title">No Enrolled Courses</h3>
          <p className="empty-state-description">
            You haven't enrolled in any courses yet. Browse available courses to get started.
          </p>
          <Link to="/courses" className="btn btn-primary">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid">
          {data.studentCourses.map((course) => (
            <div key={course.id} className="card">
              <div className="flex-between mb-2">
                <h3 style={{ color: 'var(--primary-color)', fontSize: '1.25rem' }}>
                  {course.courseCode}
                </h3>
                <span className="badge badge-primary">{course.section}</span>
              </div>
              
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1.125rem' }}>
                {course.courseName}
              </h4>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Semester: {course.semester}
              </p>

              <div className="btn-group">
                <Link
                  to={`/courses/${course.id}/edit`}
                  className="btn btn-small btn-secondary"
                >
                  Update Course
                </Link>
                <button
                  onClick={() => handleDropCourse(course.id)}
                  className="btn btn-small btn-danger"
                >
                  Drop Course
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;