import React, { useState, useEffect } from 'react';
import { Calendar, Users, CreditCard, Mail, BarChart3, Settings, LogOut, Plus, Trash2, CheckCircle, Clock, AlertCircle, BookOpen, Award, Zap, Eye, EyeOff } from 'lucide-react';

const SailingSchedulerAppV2 = () => {
  const [userRole, setUserRole] = useState('student');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentSchool, setCurrentSchool] = useState(null);
  const [activeTab, setActiveTab] = useState('booking');

  // ASA Curriculum Standards
  const ASA_CURRICULUM = {
    101: {
      name: 'Basic Keelboat (ASA 101)',
      description: 'Introduction to sailing fundamentals',
      skills: [
        'Parts of the boat (hull, rigging, sails)',
        'Points of sail (close reach, beam reach, broad reach)',
        'Tacking and jibing',
        'Upwind and downwind sailing',
        'Coming about (tacking)',
        'Reducing sail (reefing)',
        'Docking and anchoring',
        'Safety equipment and procedures',
        'Sailing terminology',
        'Basic weather understanding',
      ]
    },
    '103-104': {
      name: 'Keelboat Cruising (ASA 103-104)',
      description: 'Intermediate to advanced sailing skills',
      skills: [
        'Navigation (compass, charts, GPS)',
        'Advanced sail trim techniques',
        'Heavy weather sailing',
        'Spinnaker techniques',
        'Engine operation and maintenance',
        'Electrical systems basics',
        'Mooring and anchoring techniques',
        'Collision avoidance (COLREGS)',
        'Trip planning and piloting',
        'Communication and radio procedures',
        'Knots and line handling',
        'Emergency procedures',
      ]
    }
  };

  // Sample data with curriculum tracking
  const [classes, setClasses] = useState([
    {
      id: 1,
      level: '101',
      date: '2025-03-08',
      day: 'Saturday',
      time: '09:00',
      capacity: 4,
      enrolled: 2,
      instructor: 'John Smith',
      price: 150,
      location: 'Downtown Marina',
      dayNumber: 1, // Day 1 of 2-day class
      totalDays: 2,
      sessionNotes: 'Introduction and safety briefing',
    },
    {
      id: 2,
      level: '101',
      date: '2025-03-09',
      day: 'Sunday',
      time: '09:00',
      capacity: 4,
      enrolled: 2,
      instructor: 'Sarah Jones', // Different instructor for day 2
      price: 150,
      location: 'Downtown Marina',
      dayNumber: 2,
      totalDays: 2,
      sessionNotes: 'Advanced techniques and practice',
    },
    {
      id: 3,
      level: '103-104',
      date: '2025-03-15',
      day: 'Saturday',
      time: '10:00',
      capacity: 4,
      enrolled: 1,
      instructor: 'Mike Davis',
      price: 200,
      location: 'Downtown Marina',
      dayNumber: 1,
      totalDays: 1,
      sessionNotes: 'Navigation focus',
    },
  ]);

  const [bookings, setBookings] = useState([
    { 
      id: 1, 
      studentName: 'Alice Johnson', 
      studentId: 'STU001',
      classId: 1, 
      status: 'confirmed', 
      paymentStatus: 'paid',
      skillsChecked: {
        'Parts of the boat (hull, rigging, sails)': true,
        'Points of sail (close reach, beam reach, broad reach)': true,
        'Tacking and jibing': false,
        'Upwind and downwind sailing': false,
        'Coming about (tacking)': false,
        'Reducing sail (reefing)': false,
        'Docking and anchoring': false,
        'Safety equipment and procedures': true,
        'Sailing terminology': true,
        'Basic weather understanding': false,
      },
      progressNotes: [
        { instructor: 'John Smith', date: '2025-03-08', note: 'Quick learner, excellent attention to safety. Ready for day 2 exercises.' },
      ]
    },
    { 
      id: 2, 
      studentName: 'Bob Smith', 
      studentId: 'STU002',
      classId: 1, 
      status: 'confirmed', 
      paymentStatus: 'paid',
      skillsChecked: {
        'Parts of the boat (hull, rigging, sails)': true,
        'Points of sail (close reach, beam reach, broad reach)': false,
        'Tacking and jibing': false,
        'Upwind and downwind sailing': false,
        'Coming about (tacking)': false,
        'Reducing sail (reefing)': false,
        'Docking and anchoring': false,
        'Safety equipment and procedures': true,
        'Sailing terminology': false,
        'Basic weather understanding': false,
      },
      progressNotes: [
        { instructor: 'John Smith', date: '2025-03-08', note: 'Nervous about water. Took time to warm up. Good grip on parts of boat.' },
      ]
    },
  ]);

  const [studentNotes, setStudentNotes] = useState({});

  if (!isLoggedIn) {
    return <LoginScreen setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} setCurrentSchool={setCurrentSchool} />;
  }

  if (userRole === 'student') {
    return <StudentDashboardV2 classes={classes} bookings={bookings} ASA_CURRICULUM={ASA_CURRICULUM} setIsLoggedIn={setIsLoggedIn} />;
  }

  if (userRole === 'admin') {
    return (
      <AdminDashboardV2 
        classes={classes}
        bookings={bookings}
        ASA_CURRICULUM={ASA_CURRICULUM}
        currentSchool={currentSchool}
        setIsLoggedIn={setIsLoggedIn}
      />
    );
  }

  if (userRole === 'instructor') {
    return <InstructorDashboardV2 classes={classes} bookings={bookings} ASA_CURRICULUM={ASA_CURRICULUM} setIsLoggedIn={setIsLoggedIn} />;
  }
};

// LOGIN SCREEN (unchanged)
const LoginScreen = ({ setIsLoggedIn, setUserRole, setCurrentSchool }) => {
  const [loginMode, setLoginMode] = useState('role');
  const [schoolName, setSchoolName] = useState('');

  const handleStudentLogin = () => {
    setUserRole('student');
    setIsLoggedIn(true);
  };

  const handleAdminLogin = () => {
    if (schoolName.trim()) {
      setCurrentSchool(schoolName);
      setUserRole('admin');
      setIsLoggedIn(true);
    }
  };

  const handleInstructorLogin = () => {
    setUserRole('instructor');
    setIsLoggedIn(true);
  };

  if (loginMode === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 011-1h12a1 1 0 011 1H3zm0 4h14v2H3V5zm0 4h14v2H3V9zm0 4h14v2H3v-2z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">SailBook v2</h1>
            <p className="text-gray-600">Curriculum Tracking Edition</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setLoginMode('student')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover:scale-105"
            >
              Student Login
            </button>
            <button
              onClick={() => setLoginMode('instructor')}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover:scale-105"
            >
              Instructor Login
            </button>
            <button
              onClick={() => setLoginMode('admin')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover:scale-105"
            >
              Admin Login
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">Demo - Curriculum Tracking Enabled</p>
        </div>
      </div>
    );
  }

  if (loginMode === 'student') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Login</h2>
          <button
            onClick={handleStudentLogin}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg mb-4 transition transform hover:scale-105"
          >
            Continue as Student
          </button>
          <button
            onClick={() => setLoginMode('role')}
            className="w-full text-blue-600 hover:text-blue-700 font-semibold py-2"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  if (loginMode === 'instructor') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructor Login</h2>
          <button
            onClick={handleInstructorLogin}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg mb-4 transition transform hover:scale-105"
          >
            Continue as Instructor
          </button>
          <button
            onClick={() => setLoginMode('role')}
            className="w-full text-blue-600 hover:text-blue-700 font-semibold py-2"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  if (loginMode === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin Login</h2>
          <input
            type="text"
            placeholder="School Name"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdminLogin}
            disabled={!schoolName.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg mb-4 transition transform hover:scale-105"
          >
            Login
          </button>
          <button
            onClick={() => setLoginMode('role')}
            className="w-full text-blue-600 hover:text-blue-700 font-semibold py-2"
          >
            Back
          </button>
        </div>
      </div>
    );
  }
};

// STUDENT DASHBOARD V2
const StudentDashboardV2 = ({ classes, bookings, ASA_CURRICULUM, setIsLoggedIn }) => {
  const [expandedBooking, setExpandedBooking] = useState(null);
  const currentStudent = bookings[0]; // Demo: show first student

  if (!currentStudent) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6 shadow-lg">
          <div className="flex justify-between items-center max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold">My Sailing Progress</h1>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto p-6">
          <p className="text-gray-600">No bookings found.</p>
        </div>
      </div>
    );
  }

  const booking = currentStudent;
  const classData = classes.find(c => c.id === booking.classId);
  const curriculum = ASA_CURRICULUM[classData.level];
  const masterCount = Object.values(booking.skillsChecked).filter(v => v).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold">My Sailing Progress</h1>
            <p className="text-blue-100">Track your skills and certifications</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Current Class Status */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            {curriculum.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600 font-semibold">Class Date</p>
              <p className="text-lg font-bold text-gray-900">{classData.date} ({classData.day})</p>
              <p className="text-sm text-gray-600">Day {classData.dayNumber} of {classData.totalDays}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold">Instructor</p>
              <p className="text-lg font-bold text-gray-900">{classData.instructor}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold">Status</p>
              <p className="text-lg font-bold text-green-600">Confirmed & Paid</p>
            </div>
          </div>
          <p className="text-gray-700 bg-blue-50 p-3 rounded-lg border border-blue-200">
            <strong>Today's Focus:</strong> {classData.sessionNotes}
          </p>
        </div>

        {/* Skills Progress */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-yellow-600" />
              Skills Mastered: {masterCount}/{curriculum.skills.length}
            </h3>
            <div className="text-right">
              <p className="text-sm text-gray-600">Progress</p>
              <p className="text-2xl font-bold text-blue-600">{Math.round((masterCount / curriculum.skills.length) * 100)}%</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
              style={{ width: `${(masterCount / curriculum.skills.length) * 100}%` }}
            />
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {curriculum.skills.map((skill, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border-2 flex items-center justify-between transition ${
                  booking.skillsChecked[skill]
                    ? 'bg-green-50 border-green-300'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <span className="font-semibold text-gray-900">{skill}</span>
                {booking.skillsChecked[skill] ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <Clock className="w-5 h-5 text-gray-400" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Instructor Notes */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Eye className="w-6 h-6 text-orange-600" />
            Instructor Feedback
          </h3>
          <div className="space-y-4">
            {booking.progressNotes.map((note, idx) => (
              <div key={idx} className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-gray-900">{note.instructor}</p>
                  <p className="text-sm text-gray-600">{note.date}</p>
                </div>
                <p className="text-gray-700">{note.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Curriculum Overview */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-md p-6 border border-blue-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">About {curriculum.name}</h3>
          <p className="text-gray-700 mb-3">{curriculum.description}</p>
          <p className="text-sm text-gray-600">
            You're learning foundational sailing skills certified by the American Sailing Association (ASA). 
            These skills prepare you for independent sailing and further certifications.
          </p>
        </div>
      </div>
    </div>
  );
};

// INSTRUCTOR DASHBOARD V2
const InstructorDashboardV2 = ({ classes, bookings, ASA_CURRICULUM, setIsLoggedIn }) => {
  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedClass, setSelectedClass] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const instructorClasses = classes; // Demo - show all
  const classBookings = selectedClass ? bookings.filter(b => b.classId === selectedClass.id) : [];
  const curriculum = selectedClass ? ASA_CURRICULUM[selectedClass.level] : null;

  const handleAddNote = () => {
    if (newNote.trim() && selectedStudent && selectedClass) {
      // In real app, this saves to backend
      alert(`Note added for ${selectedStudent.studentName}: "${newNote}"`);
      setNewNote('');
    }
  };

  const handleToggleSkill = (studentId, skillName) => {
    // In real app, this updates student record
    alert(`Toggled skill "${skillName}" for student ID ${studentId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
            <p className="text-orange-100">Manage classes and track student progress</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex gap-1 px-6 py-0">
          {[
            { id: 'schedule', label: 'My Classes', icon: Calendar },
            { id: 'roster', label: 'Student Roster', icon: Users },
            { id: 'progress', label: 'Student Progress', icon: Award },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 border-b-2 transition font-semibold ${
                  activeTab === tab.id
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* SCHEDULE TAB */}
        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">My Upcoming Classes</h2>
            <div className="grid grid-cols-1 gap-4">
              {instructorClasses.map(c => (
                <div
                  key={c.id}
                  onClick={() => {
                    setSelectedClass(c);
                    setActiveTab('roster');
                  }}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer border-l-4 border-orange-600"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Level {c.level} - {ASA_CURRICULUM[c.level].name}</h3>
                      <p className="text-sm text-gray-600">{c.day}, {c.date} at {c.time}</p>
                      <p className="text-sm text-gray-600">Day {c.dayNumber} of {c.totalDays}</p>
                    </div>
                    <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {c.enrolled} Students
                    </span>
                  </div>
                  <p className="text-sm bg-orange-50 p-2 rounded border border-orange-200">
                    <strong>Session Focus:</strong> {c.sessionNotes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ROSTER TAB */}
        {activeTab === 'roster' && selectedClass && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {ASA_CURRICULUM[selectedClass.level].name} - Student Roster
              </h2>
              <button
                onClick={() => setActiveTab('schedule')}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                ← Back to Classes
              </button>
            </div>

            {classBookings.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {classBookings.map(booking => (
                  <div
                    key={booking.id}
                    onClick={() => setSelectedStudent(booking)}
                    className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer border-l-4 ${
                      selectedStudent?.id === booking.id ? 'border-orange-600 bg-orange-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{booking.studentName}</h3>
                        <p className="text-sm text-gray-600">ID: {booking.studentId}</p>
                      </div>
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                        {Object.values(booking.skillsChecked).filter(v => v).length}/{Object.keys(booking.skillsChecked).length} Skills
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No students in this class.</p>
            )}
          </div>
        )}

        {/* PROGRESS TAB */}
        {activeTab === 'progress' && selectedClass && selectedStudent && curriculum && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedStudent.studentName} - Skill Progress
              </h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                ← Back to Roster
              </button>
            </div>

            {/* Skills Checklist */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Skills Checklist - {curriculum.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {curriculum.skills.map((skill, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleToggleSkill(selectedStudent.id, skill)}
                    className={`p-4 rounded-lg border-2 flex items-center justify-between transition text-left ${
                      selectedStudent.skillsChecked[skill]
                        ? 'bg-green-50 border-green-300 hover:bg-green-100'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <span className="font-semibold text-gray-900">{skill}</span>
                    {selectedStudent.skillsChecked[skill] ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Add Progress Note */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Add Progress Note</h3>
              <p className="text-sm text-gray-600 mb-3">
                Include observations, feedback, or next steps for {selectedStudent.studentName}.
              </p>
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="E.g., 'Excellent progress on tacking. Ready for jibing practice next session.'"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 mb-3"
                rows={4}
              />
              <button
                onClick={handleAddNote}
                className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition font-semibold"
              >
                Save Note
              </button>
            </div>

            {/* Previous Notes */}
            {selectedStudent.progressNotes && selectedStudent.progressNotes.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Previous Notes</h3>
                <div className="space-y-3">
                  {selectedStudent.progressNotes.map((note, idx) => (
                    <div key={idx} className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-gray-900">{note.instructor}</p>
                        <p className="text-sm text-gray-600">{note.date}</p>
                      </div>
                      <p className="text-gray-700">{note.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'progress' && !selectedClass && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Select a class first to view student progress</p>
            <button
              onClick={() => setActiveTab('schedule')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Go to My Classes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ADMIN DASHBOARD V2
const AdminDashboardV2 = ({ classes, bookings, ASA_CURRICULUM, currentSchool, setIsLoggedIn }) => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold">SailBook Admin - Curriculum Edition</h1>
            <p className="text-indigo-100">{currentSchool}</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex gap-1 px-6 py-0">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
            { id: 'progress', label: 'Student Progress', icon: Award },
            { id: 'classes', label: 'Classes', icon: Calendar },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 border-b-2 transition font-semibold ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Curriculum Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(ASA_CURRICULUM).map(([level, curriculum]) => {
                const classesByLevel = classes.filter(c => c.level === level);
                const bookingsByLevel = bookings.filter(b => {
                  const classData = classes.find(c => c.id === b.classId);
                  return classData && classData.level === level;
                });
                return (
                  <div key={level} className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{curriculum.name}</h3>
                    <p className="text-gray-600 mb-4">{curriculum.description}</p>
                    <div className="space-y-2">
                      <p className="text-sm"><strong>Classes:</strong> {classesByLevel.length}</p>
                      <p className="text-sm"><strong>Enrolled Students:</strong> {bookingsByLevel.length}</p>
                      <p className="text-sm"><strong>Skills to Master:</strong> {curriculum.skills.length}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CURRICULUM */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">ASA Curriculum Standards</h2>
            {Object.entries(ASA_CURRICULUM).map(([level, curriculum]) => (
              <div key={level} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{curriculum.name} (Level {level})</h3>
                <p className="text-gray-600 mb-4">{curriculum.description}</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Required Skills:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {curriculum.skills.map((skill, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <Zap className="w-4 h-4 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PROGRESS */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Student Progress Summary</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Student</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Class</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Skills Completed</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {bookings.map(booking => {
                    const classData = classes.find(c => c.id === booking.classId);
                    const skillCount = Object.values(booking.skillsChecked).filter(v => v).length;
                    const totalSkills = Object.keys(booking.skillsChecked).length;
                    const progress = Math.round((skillCount / totalSkills) * 100);
                    return (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{booking.studentName}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">Level {classData.level}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{skillCount}/{totalSkills}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-green-500 h-2 rounded-full transition-all"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold text-gray-900">{progress}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CLASSES */}
        {activeTab === 'classes' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Class Schedule</h2>
            <div className="grid grid-cols-1 gap-4">
              {classes.map(c => (
                <div key={c.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Level {c.level} - {ASA_CURRICULUM[c.level].name}</h3>
                      <p className="text-sm text-gray-600">{c.day}, {c.date} at {c.time}</p>
                      <p className="text-sm text-gray-600">Day {c.dayNumber} of {c.totalDays} | Instructor: {c.instructor}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-blue-600 block">{c.enrolled}/{c.capacity} Enrolled</span>
                      <span className="text-sm font-semibold text-green-600 block">${c.price}/person</span>
                    </div>
                  </div>
                  <p className="text-sm bg-blue-50 p-2 rounded border border-blue-200">
                    <strong>Focus:</strong> {c.sessionNotes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SailingSchedulerAppV2;
