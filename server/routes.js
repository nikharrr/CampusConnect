const express = require('express');
const storage = require('./storage');

const router = express.Router();

// ============ AUTH ROUTES ============
router.post('/auth/register', (req, res) => {
  const { username, password, role } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  
  const existingUser = storage.getUserByUsername(username);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  const user = storage.createUser(username, password, role || 'student');
  req.session.userId = user.id;
  res.json({ user, message: 'User registered successfully' });
});

router.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  
  const user = storage.getUserByUsername(username);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const isValid = storage.verifyPassword(password, user.password);
  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  req.session.userId = user.id;
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword, message: 'Login successful' });
});

router.post('/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.json({ message: 'Logout successful' });
  });
});

router.get('/auth/me', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  const user = storage.getUserById(req.session.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  res.json({ user });
});

// ============ USER ROUTES ============
router.get('/users', (req, res) => {
  const users = storage.getAllUsers();
  res.json({ users });
});

router.get('/users/:id', (req, res) => {
  const user = storage.getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({ user });
});

// ============ COURSE ROUTES ============
router.get('/courses', (req, res) => {
  const courses = storage.getAllCourses();
  res.json({ courses });
});

router.get('/courses/:id', (req, res) => {
  const course = storage.getCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json({ course });
});

router.post('/courses', (req, res) => {
  const { code, name, description, credits } = req.body;
  
  if (!code || !name) {
    return res.status(400).json({ message: 'Code and name are required' });
  }
  
  const course = storage.createCourse({ code, name, description, credits });
  res.status(201).json({ course, message: 'Course created successfully' });
});

router.put('/courses/:id', (req, res) => {
  const course = storage.updateCourse(req.params.id, req.body);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json({ course, message: 'Course updated successfully' });
});

router.delete('/courses/:id', (req, res) => {
  const course = storage.deleteCourse(req.params.id);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json({ message: 'Course deleted successfully' });
});

// ============ ASSIGNMENT ROUTES ============
router.get('/courses/:courseId/assignments', (req, res) => {
  const assignments = storage.getAssignmentsByCourseId(req.params.courseId);
  res.json({ assignments });
});

router.post('/courses/:courseId/assignments', (req, res) => {
  const { title, description, dueDate, maxPoints } = req.body;
  
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }
  
  const assignment = storage.createAssignment(req.params.courseId, {
    title,
    description,
    dueDate,
    maxPoints
  });
  
  res.status(201).json({ assignment, message: 'Assignment created successfully' });
});

router.get('/assignments/:id', (req, res) => {
  const assignment = storage.getAssignmentById(req.params.id);
  if (!assignment) {
    return res.status(404).json({ message: 'Assignment not found' });
  }
  res.json({ assignment });
});

router.put('/assignments/:id', (req, res) => {
  const assignment = storage.updateAssignment(req.params.id, req.body);
  if (!assignment) {
    return res.status(404).json({ message: 'Assignment not found' });
  }
  res.json({ assignment, message: 'Assignment updated successfully' });
});

router.delete('/assignments/:id', (req, res) => {
  const assignment = storage.deleteAssignment(req.params.id);
  if (!assignment) {
    return res.status(404).json({ message: 'Assignment not found' });
  }
  res.json({ message: 'Assignment deleted successfully' });
});

router.post('/assignments/:id/submissions', (req, res) => {
  const { studentId, fileUrl, content } = req.body;
  
  if (!studentId) {
    return res.status(400).json({ message: 'Student ID is required' });
  }
  
  const submission = storage.createSubmission(req.params.id, studentId, {
    fileUrl,
    content
  });
  
  res.status(201).json({ submission, message: 'Submission created successfully' });
});

router.get('/assignments/:id/submissions', (req, res) => {
  const submissions = storage.getSubmissionsByAssignmentId(req.params.id);
  res.json({ submissions });
});

// ============ STUDENT ROUTES ============
router.get('/students', (req, res) => {
  const students = storage.getAllStudents();
  res.json({ students });
});

router.post('/students', (req, res) => {
  const { name, email, rollNumber, userId } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  
  const student = storage.createStudent({ name, email, rollNumber, userId });
  res.status(201).json({ student, message: 'Student created successfully' });
});

router.get('/students/:id', (req, res) => {
  const student = storage.getStudentById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.json({ student });
});

// ============ ENROLLMENT ROUTES ============
router.post('/courses/:courseId/enroll', (req, res) => {
  const { studentId } = req.body;
  
  if (!studentId) {
    return res.status(400).json({ message: 'Student ID is required' });
  }
  
  const enrollment = storage.enrollStudent(req.params.courseId, studentId);
  res.status(201).json({ enrollment, message: 'Student enrolled successfully' });
});

router.get('/courses/:courseId/students', (req, res) => {
  const students = storage.getStudentsByCourseId(req.params.courseId);
  res.json({ students });
});

// ============ FACULTY ROUTES ============
router.get('/faculty', (req, res) => {
  const faculty = storage.getAllFaculty();
  res.json({ faculty });
});

router.post('/faculty', (req, res) => {
  const { name, email, department, userId } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  
  const faculty = storage.createFaculty({ name, email, department, userId });
  res.status(201).json({ faculty, message: 'Faculty created successfully' });
});

// ============ TIMETABLE ROUTES ============
router.get('/timetable', (req, res) => {
  const timetable = storage.getAllTimetable();
  res.json({ timetable });
});

router.post('/timetable', (req, res) => {
  const { courseId, day, startTime, endTime, room } = req.body;
  
  if (!courseId || !day || !startTime || !endTime) {
    return res.status(400).json({ message: 'Course ID, day, start time, and end time are required' });
  }
  
  const entry = storage.createTimetableEntry({ courseId, day, startTime, endTime, room });
  res.status(201).json({ entry, message: 'Timetable entry created successfully' });
});

// ============ NOTICE ROUTES ============
router.get('/notices', (req, res) => {
  const notices = storage.getAllNotices();
  res.json({ notices });
});

router.post('/notices', (req, res) => {
  const { title, content, author } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }
  
  const notice = storage.createNotice({ title, content, author });
  res.status(201).json({ notice, message: 'Notice created successfully' });
});

router.delete('/notices/:id', (req, res) => {
  const notice = storage.deleteNotice(req.params.id);
  if (!notice) {
    return res.status(404).json({ message: 'Notice not found' });
  }
  res.json({ message: 'Notice deleted successfully' });
});

// ============ ATTENDANCE ROUTES ============
router.get('/courses/:courseId/attendance', (req, res) => {
  const attendance = storage.getAttendanceByCourseId(req.params.courseId);
  res.json({ attendance });
});

router.post('/courses/:courseId/attendance', (req, res) => {
  const { studentId, date, status } = req.body;
  
  if (!studentId || !date || !status) {
    return res.status(400).json({ message: 'Student ID, date, and status are required' });
  }
  
  const attendance = storage.createAttendance(req.params.courseId, studentId, date, status);
  res.status(201).json({ attendance, message: 'Attendance recorded successfully' });
});

// ============ REPORTS ROUTES ============
router.get('/reports/grades', (req, res) => {
  const { courseId } = req.query;
  
  // Get assignments for the course
  const assignments = courseId 
    ? storage.getAssignmentsByCourseId(courseId)
    : [];
  
  // Get all submissions and calculate grades
  const gradesReport = assignments.map(assignment => {
    const submissions = storage.getSubmissionsByAssignmentId(assignment.id);
    return {
      assignment,
      submissions,
      averageGrade: submissions.length > 0 
        ? submissions.reduce((sum, s) => sum + (s.grade || 0), 0) / submissions.length 
        : 0
    };
  });
  
  res.json({ gradesReport });
});

router.get('/reports/attendance', (req, res) => {
  const { studentId } = req.query;
  
  if (!studentId) {
    return res.status(400).json({ message: 'Student ID is required' });
  }
  
  const attendance = storage.getAttendanceByStudentId(studentId);
  
  const totalClasses = attendance.length;
  const presentClasses = attendance.filter(a => a.status === 'present').length;
  const attendancePercentage = totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0;
  
  res.json({ 
    attendance,
    summary: {
      total: totalClasses,
      present: presentClasses,
      absent: totalClasses - presentClasses,
      percentage: attendancePercentage.toFixed(2)
    }
  });
});

// ============ FILE UPLOAD ROUTE (Optional) ============
router.post('/uploads', (req, res) => {
  // For now, just return a mock file URL
  // In production, integrate with a file storage service (S3, Cloudinary, etc.)
  const mockFileUrl = `https://example.com/uploads/${Date.now()}_${req.body.filename || 'file.pdf'}`;
  res.json({ fileUrl: mockFileUrl });
});

module.exports = router;
