// dashboard.js - Dynamic dashboard using data.js API

const API = window.StudentDataAPI;
const punctualityBody = document.getElementById('punctualityBody');

function renderPunctuality(students, stats) {
    punctualityBody.innerHTML = '';
    students.forEach(student => {
        const st = stats[student.id] || { present: 0, absent: 0, late: 0 };
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.strand || 'N/A'}</td>
            <td>${student.section}</td>
            <td style="color:#2ecc71; font-weight: bold;">${st.present}</td>
            <td style="color:#e74c3c; font-weight: bold;">${st.absent}</td>
            <td style="color:#f39c12; font-weight: bold;">${st.late}</td>
        `;
        punctualityBody.appendChild(row);
    });
}

window.addEventListener('load', function () {
    // Today's summary
    const summary = API.getLatestAttendanceSummary();
    document.getElementById('totalStudents').textContent = summary.total;
    document.getElementById('presentCount').textContent = summary.present;
    document.getElementById('absentCount').textContent = summary.absent;
    document.getElementById('lateCount').textContent = summary.late;
    
    // Punctuality stats
    const students = API.loadStudents();
    const stats = API.getAttendanceStats();
    renderPunctuality(students, stats);
});
