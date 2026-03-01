import { gql } from '@apollo/client';

// Auth Mutations
export const SIGNUP_MUTATION = gql`
  mutation Signup(
    $studentNumber: String!
    $password: String!
    $firstName: String!
    $lastName: String!
    $address: String!
    $city: String!
    $phoneNumber: String!
    $email: String!
    $program: String!
  ) {
    signup(
      studentNumber: $studentNumber
      password: $password
      firstName: $firstName
      lastName: $lastName
      address: $address
      city: $city
      phoneNumber: $phoneNumber
      email: $email
      program: $program
    ) {
      token
      student {
        id
        studentNumber
        firstName
        lastName
        email
        program
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($studentNumber: String!, $password: String!) {
    login(studentNumber: $studentNumber, password: $password) {
      token
      student {
        id
        studentNumber
        firstName
        lastName
        email
        program
      }
    }
  }
`;

// Course Queries
export const GET_ALL_COURSES = gql`
  query GetAllCourses {
    courses {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const GET_STUDENT_COURSES = gql`
  query GetStudentCourses($studentId: ID!) {
    studentCourses(studentId: $studentId) {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const GET_COURSE_STUDENTS = gql`
  query GetCourseStudents($courseId: ID!) {
    courseStudents(courseId: $courseId) {
      id
      studentNumber
      firstName
      lastName
      email
      program
    }
  }
`;

// Student Queries
export const GET_ALL_STUDENTS = gql`
  query GetAllStudents {
    students {
      id
      studentNumber
      firstName
      lastName
      email
      program
      city
    }
  }
`;

// Course Mutations
export const ADD_COURSE = gql`
  mutation AddCourse(
    $courseCode: String!
    $courseName: String!
    $section: String!
    $semester: String!
  ) {
    addCourse(
      courseCode: $courseCode
      courseName: $courseName
      section: $section
      semester: $semester
    ) {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const UPDATE_COURSE = gql`
  mutation UpdateCourse(
    $id: ID!
    $courseCode: String
    $courseName: String
    $section: String
    $semester: String
  ) {
    updateCourse(
      id: $id
      courseCode: $courseCode
      courseName: $courseName
      section: $section
      semester: $semester
    ) {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id) {
      id
      courseCode
      courseName
    }
  }
`;

// Enrollment Mutations
export const ENROLL_COURSE = gql`
  mutation EnrollCourse($studentId: ID!, $courseId: ID!) {
    enrollCourse(studentId: $studentId, courseId: $courseId) {
      id
      studentNumber
      firstName
      lastName
    }
  }
`;

export const DROP_COURSE = gql`
  mutation DropCourse($studentId: ID!, $courseId: ID!) {
    dropCourse(studentId: $studentId, courseId: $courseId) {
      id
      studentNumber
      firstName
      lastName
    }
  }
`;