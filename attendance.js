const today = new Date();
document.getElementById("date").textContent = today.toDateString();

document.querySelector(".add-btn").addEventListener("click", function () {

    const students = [
        { name: "Castro", key: "student1" },
        { name: "Sunga", key: "student2" },
        { name: "Gabucan", key: "student3" }
    ];

    let today = [];

    students.forEach(student => {

        const selected = document.querySelector(
            `input[name="${student.key}"]:checked`
        );

        today.push({
            name: student.name,
            status: selected ? selected.value : "absent"
        });
    });

    let history = JSON.parse(localStorage.getItem("attendanceHistory")) || [];

    history.push({
        date: new Date().toLocaleDateString(),
        data: today
    });

    localStorage.setItem("attendanceHistory", JSON.stringify(history));

    alert("Saved!");
    window.location.href = "dashboard.html";
});