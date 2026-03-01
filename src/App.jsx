import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import client from './utils/apolloClient';
import { AuthProvider } from './utils/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AllCourses from './pages/AllCourses';
import MyCourses from './pages/MyCourses';
import AddCourse from './pages/AddCourse';
import EditCourse from './pages/EditCourse';
import AllStudents from './pages/AllStudents';
import CourseStudents from './pages/CourseStudents';
import './styles/App.css';

function App() {
  return (
    <ApolloProvider client={client}>
      <AuthProvider>
        <Router>
          <div className="app">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/courses"
                element={
                  <ProtectedRoute>
                    <AllCourses />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/courses/add"
                element={
                  <ProtectedRoute>
                    <AddCourse />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/courses/:id/edit"
                element={
                  <ProtectedRoute>
                    <EditCourse />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/courses/:id/students"
                element={
                  <ProtectedRoute>
                    <CourseStudents />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/my-courses"
                element={
                  <ProtectedRoute>
                    <MyCourses />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/students"
                element={
                  <ProtectedRoute>
                    <AllStudents />
                  </ProtectedRoute>
                }
              />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ApolloProvider>
  );
}

export default App;