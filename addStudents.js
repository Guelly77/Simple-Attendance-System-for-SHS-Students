//for adding of students
let addBtn = document.querySelector(".add-btn");
let table = document.getElementById("studentTable");

addBtn.addEventListener("click", function(){
    const studentID = prompt("Enter Student ID: ");
    const name = prompt("Enter Student Name: ");
    const section = prompt("Enter Section: ");

    if (!studentID || !name || !section) return;

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${studentID}</td>
        <td>${name}</td>
        <td>${section}</td>
        <td>
            <button class="edit-btn">EDIT</button>
            <button class="delete-btn">DELETE</button>
        </td>
    `;

    table.appendChild(newRow);

    attachEdit(newRow);
    attachDelete(newRow);
});

// for editing students information
function attachEdit(row) {
    row.querySelector(".edit-btn").addEventListener("click", function () {
        const cells = row.querySelectorAll("td");

        const newID = prompt("Edit Student ID:", cells[0].textContent);
        const newName = prompt("Edit Student Name:", cells[1].textContent);
        const newSection = prompt("Edit Section:", cells[2].textContent);

        if (!newID || !newName || !newSection) return;

        cells[0].textContent = newID;
        cells[1].textContent = newName;
        cells[2].textContent = newSection;
    });
}

// attach edit to existing rows
document.querySelectorAll("#studentTable tr").forEach(attachEdit);

// for deleting student information
function attachDelete(row) {
    const deleteBtn = row.querySelector(".delete-btn");

    if (!deleteBtn) return;

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this student?")) {
            row.remove();
        }
    });
}


// APPLY TO EXISTING ROWS (if any)
document.querySelectorAll("#studentTable tr").forEach(row => {
    attachEdit(row);
    attachDelete(row);
});

