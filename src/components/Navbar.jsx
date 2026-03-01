import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Student Course System
        </Link>
        
        {isAuthenticated ? (
          <ul className="navbar-menu">
            <li>
              <Link to="/dashboard" className="navbar-link">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/courses" className="navbar-link">
                All Courses
              </Link>
            </li>
            <li>
              <Link to="/my-courses" className="navbar-link">
                My Courses
              </Link>
            </li>
            <li>
              <Link to="/students" className="navbar-link">
                Students
              </Link>
            </li>
            <li>
              <span className="navbar-link" style={{ color: 'var(--primary-color)' }}>
                {user?.firstName} {user?.lastName}
              </span>
            </li>
            <li>
              <button onClick={handleLogout} className="btn btn-small btn-outline">
                Logout
              </button>
            </li>
          </ul>
        ) : (
          <ul className="navbar-menu">
            <li>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
            </li>
            <li>
              <Link to="/signup" className="btn btn-small btn-primary">
                Sign Up
              </Link>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;