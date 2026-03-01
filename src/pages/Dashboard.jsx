import { useAuth } from '../utils/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">
          Welcome, {user?.firstName} {user?.lastName}!
        </h1>
        <p className="page-subtitle">
          Student Number: {user?.studentNumber} | Program: {user?.program}
        </p>
      </div>

      <div className="grid grid-3">
        <div className="card">
          <div className="card-header">My Courses</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            View and manage your enrolled courses
          </p>
          <Link to="/my-courses" className="btn btn-primary btn-small">
            View My Courses
          </Link>
        </div>

        <div className="card">
          <div className="card-header">All Courses</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Browse and enroll in available courses
          </p>
          <Link to="/courses" className="btn btn-primary btn-small">
            Browse Courses
          </Link>
        </div>

        <div className="card">
          <div className="card-header">Students</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            View all students in the system
          </p>
          <Link to="/students" className="btn btn-primary btn-small">
            View Students
          </Link>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-header">Quick Actions</div>
        <div className="btn-group">
          <Link to="/courses/add" className="btn btn-success">
            Add New Course
          </Link>
          <Link to="/my-courses" className="btn btn-outline">
            Manage My Enrollments
          </Link>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">Student Information</div>
        <div className="grid grid-2">
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Email
            </p>
            <p style={{ fontWeight: '500' }}>{user?.email}</p>
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Student Number
            </p>
            <p style={{ fontWeight: '500' }}>{user?.studentNumber}</p>
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Program
            </p>
            <p style={{ fontWeight: '500' }}>{user?.program}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;