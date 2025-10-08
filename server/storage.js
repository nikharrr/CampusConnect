// In-memory storage module
// TODO: To switch to SQL database, set DATABASE_URL env var and use a proper ORM/query builder

const { randomUUID } = require('crypto');
const bcrypt = require('bcrypt');

// In-memory data stores
const data = {
  users: [],
  courses: [],
  assignments: [],
  submissions: [],
  students: [],
  faculty: [],
  enrollments: [],
  timetable: [],
  notices: [],
  attendance: []
};

// Helper functions for users
function createUser(username, password, role = 'student') {
  const id = randomUUID();
  const hashedPassword = bcrypt.hashSync(password, 10);
  const user = { id, username, password: hashedPassword, role };
  data.users.push(user);
  return { id, username, role }; // Don't return password
}

function getUserByUsername(username) {
  return data.users.find(u => u.username === username);
}

function getUserById(id) {
  const user = data.users.find(u => u.id === id);
  if (user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

function getAllUsers() {
  return data.users.map(({ password, ...user }) => user);
}

function verifyPassword(password, hashedPassword) {
  return bcrypt.compareSync(password, hashedPassword);
}

// Helper functions for courses
function createCourse(courseData) {
  const id = randomUUID();
  const course = { id, ...courseData, createdAt: new Date().toISOString() };
  data.courses.push(course);
  return course;
}

function getCourseById(id) {
  return data.courses.find(c => c.id === id);
}

function getAllCourses() {
  return data.courses;
}

function updateCourse(id, updates) {
  const index = data.courses.findIndex(c => c.id === id);
  if (index !== -1) {
    data.courses[index] = { ...data.courses[index], ...updates };
    return data.courses[index];
  }
  return null;
}

function deleteCourse(id) {
  const index = data.courses.findIndex(c => c.id === id);
  if (index !== -1) {
    return data.courses.splice(index, 1)[0];
  }
  return null;
}

// Helper functions for assignments
function createAssignment(courseId, assignmentData) {
  const id = randomUUID();
  const assignment = { id, courseId, ...assignmentData, createdAt: new Date().toISOString() };
  data.assignments.push(assignment);
  return assignment;
}

function getAssignmentsByCourseId(courseId) {
  return data.assignments.filter(a => a.courseId === courseId);
}

function getAssignmentById(id) {
  return data.assignments.find(a => a.id === id);
}

function updateAssignment(id, updates) {
  const index = data.assignments.findIndex(a => a.id === id);
  if (index !== -1) {
    data.assignments[index] = { ...data.assignments[index], ...updates };
    return data.assignments[index];
  }
  return null;
}

function deleteAssignment(id) {
  const index = data.assignments.findIndex(a => a.id === id);
  if (index !== -1) {
    return data.assignments.splice(index, 1)[0];
  }
  return null;
}

// Helper functions for submissions
function createSubmission(assignmentId, studentId, submissionData) {
  const id = randomUUID();
  const submission = { 
    id, 
    assignmentId, 
    studentId, 
    ...submissionData, 
    submittedAt: new Date().toISOString() 
  };
  data.submissions.push(submission);
  return submission;
}

function getSubmissionsByAssignmentId(assignmentId) {
  return data.submissions.filter(s => s.assignmentId === assignmentId);
}

// Helper functions for students
function createStudent(studentData) {
  const id = randomUUID();
  const student = { id, ...studentData, createdAt: new Date().toISOString() };
  data.students.push(student);
  return student;
}

function getAllStudents() {
  return data.students;
}

function getStudentById(id) {
  return data.students.find(s => s.id === id);
}

// Helper functions for enrollments
function enrollStudent(courseId, studentId) {
  const id = randomUUID();
  const enrollment = { id, courseId, studentId, enrolledAt: new Date().toISOString() };
  data.enrollments.push(enrollment);
  return enrollment;
}

function getStudentsByCourseId(courseId) {
  const courseEnrollments = data.enrollments.filter(e => e.courseId === courseId);
  return courseEnrollments.map(e => data.students.find(s => s.id === e.studentId)).filter(Boolean);
}

// Helper functions for faculty
function createFaculty(facultyData) {
  const id = randomUUID();
  const faculty = { id, ...facultyData, createdAt: new Date().toISOString() };
  data.faculty.push(faculty);
  return faculty;
}

function getAllFaculty() {
  return data.faculty;
}

// Helper functions for timetable
function createTimetableEntry(entryData) {
  const id = randomUUID();
  const entry = { id, ...entryData };
  data.timetable.push(entry);
  return entry;
}

function getAllTimetable() {
  return data.timetable;
}

// Helper functions for notices
function createNotice(noticeData) {
  const id = randomUUID();
  const notice = { id, ...noticeData, createdAt: new Date().toISOString() };
  data.notices.push(notice);
  return notice;
}

function getAllNotices() {
  return data.notices;
}

function deleteNotice(id) {
  const index = data.notices.findIndex(n => n.id === id);
  if (index !== -1) {
    return data.notices.splice(index, 1)[0];
  }
  return null;
}

// Helper functions for attendance
function createAttendance(courseId, studentId, date, status) {
  const id = randomUUID();
  const attendance = { id, courseId, studentId, date, status };
  data.attendance.push(attendance);
  return attendance;
}

function getAttendanceByCourseId(courseId) {
  return data.attendance.filter(a => a.courseId === courseId);
}

function getAttendanceByStudentId(studentId) {
  return data.attendance.filter(a => a.studentId === studentId);
}

// Seed data for development
function seedData() {
  // Create sample users
  const admin = createUser('admin', 'admin123', 'admin');
  const teacher = createUser('teacher', 'teacher123', 'teacher');
  const student1 = createUser('student1', 'student123', 'student');
  
  // Create sample students
  const john = createStudent({ 
    name: 'John Doe', 
    email: 'john@example.com', 
    rollNumber: 'ST001',
    userId: student1.id 
  });
  
  const jane = createStudent({ 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    rollNumber: 'ST002' 
  });
  
  // Create sample faculty
  createFaculty({ 
    name: 'Dr. Smith', 
    email: 'smith@example.com', 
    department: 'Computer Science',
    userId: teacher.id 
  });
  
  // Create sample courses
  const cs101 = createCourse({ 
    code: 'CS101', 
    name: 'Introduction to Programming', 
    description: 'Learn the basics of programming',
    credits: 3 
  });
  
  const cs201 = createCourse({ 
    code: 'CS201', 
    name: 'Data Structures', 
    description: 'Advanced data structures and algorithms',
    credits: 4 
  });
  
  // Enroll students
  enrollStudent(cs101.id, john.id);
  enrollStudent(cs101.id, jane.id);
  enrollStudent(cs201.id, john.id);
  
  // Create sample assignments
  createAssignment(cs101.id, { 
    title: 'Assignment 1', 
    description: 'Create a hello world program',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    maxPoints: 100 
  });
  
  createAssignment(cs201.id, { 
    title: 'Binary Tree Implementation', 
    description: 'Implement a binary search tree',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    maxPoints: 150 
  });
  
  // Create sample timetable
  createTimetableEntry({ 
    courseId: cs101.id, 
    day: 'Monday', 
    startTime: '09:00', 
    endTime: '10:30',
    room: 'Room 101' 
  });
  
  createTimetableEntry({ 
    courseId: cs201.id, 
    day: 'Wednesday', 
    startTime: '11:00', 
    endTime: '12:30',
    room: 'Room 202' 
  });
  
  // Create sample notices
  createNotice({ 
    title: 'Welcome to the new semester', 
    content: 'Classes begin next week. Please check your timetable.',
    author: 'Admin' 
  });
  
  createNotice({ 
    title: 'Library Hours Updated', 
    content: 'The library will now be open until 10 PM on weekdays.',
    author: 'Library Staff' 
  });
  
  // Create sample attendance
  const today = new Date().toISOString().split('T')[0];
  createAttendance(cs101.id, john.id, today, 'present');
  createAttendance(cs101.id, jane.id, today, 'present');
  
  console.log('Seed data created successfully');
}

// Initialize seed data on startup
seedData();

module.exports = {
  // User functions
  createUser,
  getUserByUsername,
  getUserById,
  getAllUsers,
  verifyPassword,
  
  // Course functions
  createCourse,
  getCourseById,
  getAllCourses,
  updateCourse,
  deleteCourse,
  
  // Assignment functions
  createAssignment,
  getAssignmentsByCourseId,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  
  // Submission functions
  createSubmission,
  getSubmissionsByAssignmentId,
  
  // Student functions
  createStudent,
  getAllStudents,
  getStudentById,
  
  // Enrollment functions
  enrollStudent,
  getStudentsByCourseId,
  
  // Faculty functions
  createFaculty,
  getAllFaculty,
  
  // Timetable functions
  createTimetableEntry,
  getAllTimetable,
  
  // Notice functions
  createNotice,
  getAllNotices,
  deleteNotice,
  
  // Attendance functions
  createAttendance,
  getAttendanceByCourseId,
  getAttendanceByStudentId
};
