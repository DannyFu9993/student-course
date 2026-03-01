import { useQuery } from '@apollo/client';
import { GET_ALL_STUDENTS } from '../utils/graphql';

const AllStudents = () => {
  const { loading, error, data } = useQuery(GET_ALL_STUDENTS);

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
        <h1 className="page-title">All Students</h1>
        <p className="page-subtitle">
          Total Students: {data?.students?.length || 0}
        </p>
      </div>

      {!data?.students || data.students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3 className="empty-state-title">No Students Found</h3>
          <p className="empty-state-description">
            There are no students registered in the system yet.
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Student Number</th>
                <th>Name</th>
                <th>Email</th>
                <th>Program</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {data.students.map((student) => (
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
                  <td>{student.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AllStudents;