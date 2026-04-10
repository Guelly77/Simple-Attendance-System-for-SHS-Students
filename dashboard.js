window.addEventListener("load", function () {

    const history = JSON.parse(localStorage.getItem("attendanceHistory")) || [];
    if (history.length === 0) return;

    const latestDay = history[history.length - 1];

    let present = 0;
    let absent = 0;
    let late = 0;

    latestDay.data.forEach(student => {
        if (student.status === "present") present++;
        else if (student.status === "absent") absent++;
        else if (student.status === "late") late++;
    });

    document.getElementById("totalStudents").textContent = latestDay.data.length;
    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;
    document.getElementById("lateCount").textContent = late;

    // SAFE STATS INIT (prevents undefined errors)
    let stats = {
        Castro: { present: 0, absent: 0, late: 0 },
        Sunga: { present: 0, absent: 0, late: 0 },
        Gabucan: { present: 0, absent: 0, late: 0 }
    };

    history.forEach(day => {
        day.data.forEach(student => {

            const name = student.name?.trim();

            // IMPORTANT: prevent crash if name mismatch
            if (!stats[name]) return;

            if (student.status === "present") {
                stats[name].present++;
            } 
            else if (student.status === "absent") {
                stats[name].absent++;
            } 
            else if (student.status === "late") {
                stats[name].late++;
            }
        });
    });

    // UPDATE TABLE SAFELY
    document.querySelector(".castro-present").textContent = stats.Castro.present;
    document.querySelector(".castro-absent").textContent = stats.Castro.absent;
    document.querySelector(".castro-late").textContent = stats.Castro.late;

    document.querySelector(".sunga-present").textContent = stats.Sunga.present;
    document.querySelector(".sunga-absent").textContent = stats.Sunga.absent;
    document.querySelector(".sunga-late").textContent = stats.Sunga.late;

    document.querySelector(".gabucan-present").textContent = stats.Gabucan.present;
    document.querySelector(".gabucan-absent").textContent = stats.Gabucan.absent;
    document.querySelector(".gabucan-late").textContent = stats.Gabucan.late;
});