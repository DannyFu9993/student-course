import { useQuery } from '@apollo/client';
import { useParams, useNavigate } from 'react-router-dom';
import { GET_COURSE_STUDENTS, GET_ALL_COURSES } from '../utils/graphql';

const CourseStudents = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { loading, error, data } = useQuery(GET_COURSE_STUDENTS, {
    variables: { courseId: id },
  });

  const { data: coursesData } = useQuery(GET_ALL_COURSES);

  const course = coursesData?.courses?.find((c) => c.id === id);

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">
          Error loading students: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">
          Students Enrolled in {course?.courseCode}
        </h1>
        <p className="page-subtitle">
          {course?.courseName} - Section {course?.section} ({course?.semester})
        </p>
      </div>

      <button
        onClick={() => navigate('/courses')}
        className="btn btn-secondary mb-3"
      >
        ← Back to Courses
      </button>

      {!data?.courseStudents || data.courseStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3 className="empty-state-title">No Students Enrolled</h3>
          <p className="empty-state-description">
            No students have enrolled in this course yet.
          </p>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            Enrolled Students ({data.courseStudents.length})
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Student Number</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Program</th>
                </tr>
              </thead>
              <tbody>
                {data.courseStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <strong>{student.studentNumber}</strong>
                    </td>
                    <td>
                      {student.firstName} {student.lastName}
                    </td>
                    <td>{student.email}</td>
                    <td>
                      <span className="badge badge-primary">
                        {student.program}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseStudents;