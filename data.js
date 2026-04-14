// data.js - Centralized persistent data API for Student Management System
// Single source of truth using localStorage

const STUDENTS_KEY = 'students';
const ATTENDANCE_KEY = 'attendanceHistory';

// Seed data (matching current hardcoded students)
const SEED_STUDENTS = [
    { id: '2023301825', name: 'Castro, Miguel Ervin', section: 'STEM A', strand: 'STEM' },
    { id: '2021430407', name: 'Gabucan, Andrei Paul', section: 'ABM C', strand: 'ABM' },
    { id: '2032832323', name: 'Sunga, Joshua Bryce E.', section: 'HUMSS D', strand: 'HUMSS' }
];

function loadStudents() {
    let students = JSON.parse(localStorage.getItem(STUDENTS_KEY));
    if (!students || !Array.isArray(students)) {
        students = [...SEED_STUDENTS];
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    } else {
        // Migrate missing strand
        students = students.map(student => {
            if (!student.strand) {
                if (student.section.toUpperCase().includes('STEM')) student.strand = 'STEM';
                else if (student.section.toUpperCase().includes('ABM')) student.strand = 'ABM';
                else if (student.section.toUpperCase().includes('HUMSS') || student.section.toUpperCase().includes('HUMMS')) student.strand = 'HUMSS';
                else if (student.section.toUpperCase().includes('GAS')) student.strand = 'GAS';
                else if (student.section.toUpperCase().includes('TVL')) student.strand = 'TVL';
                else if (student.section.toUpperCase().includes('SPORT')) student.strand = 'Sports';
                else if (student.section.toUpperCase().includes('ARTS')) student.strand = 'Arts & Design';
                else student.strand = 'GAS'; // default
            }
            return student;
        });
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    }
    return students;
}

function saveStudent(student) {
    if (!student.id || !student.name || !student.section || !student.strand) {
        throw new Error('Student ID, name, section, and strand are required');
    }
    if (student.id.trim() === '') {
        throw new Error('Student ID cannot be empty');
    }

    const students = loadStudents();
    const existingIndex = students.findIndex(s => s.id === student.id);
    
    if (existingIndex !== -1 && student.id === students[existingIndex].id) {
        // Update existing
        students[existingIndex] = { ...student };
    } else if (students.some(s => s.id === student.id)) {
        throw new Error('Student ID already exists');
    } else {
        // Add new
        students.push({ ...student });
    }
    
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    return students;
}

function deleteStudent(id) {
    if (!id) throw new Error('ID required');
    
    // Remove from students
    let students = loadStudents().filter(s => s.id !== id);
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    
    // Clean ALL attendance records for this student
    let history = loadAttendanceHistory();
    history = history.filter(day => 
        !day.data.some(record => record.studentId === id)
    );
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(history));
    
    return students;
}

function loadAttendanceHistory() {
    return JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || [];
}

function saveAttendance(day) {
    if (!day.date || !Array.isArray(day.data)) {
        throw new Error('Invalid attendance day format');
    }
    const history = loadAttendanceHistory();
    history.push(day);
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(history));
    return history;
}

function getAttendanceStats(studentId = null) {
    const history = loadAttendanceHistory();
    const stats = {};
    
    history.forEach(day => {
        day.data.forEach(record => {
            if (!stats[record.studentId]) {
                stats[record.studentId] = { present: 0, absent: 0, late: 0 };
            }
            stats[record.studentId][record.status]++;
        });
    });
    
    if (studentId) {
        return stats[studentId] || { present: 0, absent: 0, late: 0 };
    }
    return stats;
}

function getLatestAttendanceSummary() {
    const history = loadAttendanceHistory();
    if (history.length === 0) return { total: 0, present: 0, absent: 0, late: 0 };
    
    const latest = history[history.length - 1];
    const counts = { present: 0, absent: 0, late: 0 };
    latest.data.forEach(record => counts[record.status]++);
    return { total: latest.data.length, ...counts };
}

// Export for use in other JS files
window.StudentDataAPI = {
    loadStudents,
    saveStudent,
    deleteStudent,
    loadAttendanceHistory,
    saveAttendance,
    getAttendanceStats,
    getLatestAttendanceSummary
};

