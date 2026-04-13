// attendance.js - Dynamic attendance using data.js API

const API = window.StudentDataAPI;
const tableBody = document.getElementById('attendanceTable');
const saveBtn = document.querySelector('.add-btn');
const dateEl = document.getElementById('date');

function showToast(message, type = 'success') {
    const existing = document.getElementById('toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.textContent = message;
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed; top: 20px; right: 20px; padding: 16px 20px; 
        background: ${type === 'error' ? '#f87171' : '#10b981'}; color: white; 
        border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000; font-weight: 500; max-width: 300px;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function getCheckedStatus(name) {
    const selected = document.querySelector(`input[name="${name}"]:checked`);
    return selected ? selected.value : 'absent';
}

function renderAttendanceTable(students) {
    tableBody.innerHTML = '';
    students.forEach(student => {
        const row = document.createElement('tr');
        row.dataset.studentId = student.id;
        row.innerHTML = `
            <td>${student.name} (${student.id})</td>
            <td><input type="radio" name="status-${student.id}" value="present"></td>
            <td><input type="radio" name="status-${student.id}" value="absent"></td>
            <td><input type="radio" name="status-${student.id}" value="late"></td>
        `;
        tableBody.appendChild(row);
    });
}

function saveAttendanceData() {
    const today = new Date();
    const students = API.loadStudents();
    
    const records = students.map(student => ({
        studentId: student.id,
        status: getCheckedStatus(`status-${student.id}`)
    }));
    
    const day = {
        date: today.toLocaleDateString(),
        data: records
    };
    
    try {
        API.saveAttendance(day);
        showToast('Attendance saved successfully!');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// Event listeners
saveBtn.addEventListener('click', saveAttendanceData);

// Init
window.addEventListener('load', () => {
    const today = new Date();
    dateEl.textContent = today.toDateString();
    renderAttendanceTable(API.loadStudents());
});
