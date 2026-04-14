// addStudents.js - Dynamic Student CRUD using data.js API

const API = window.StudentDataAPI;
const tableBody = document.getElementById('studentTable');
const addBtn = document.querySelector('.add-btn');

// UI helpers
function showToast(message, type = 'success') {
    // Remove existing toast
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

function showModal(title, contentHTML, onSubmit) {
    const modal = document.createElement('div');
    modal.id = 'studentModal';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
        background: rgba(0,0,0,0.5); z-index: 1000; display: flex; 
        align-items: center; justify-content: center;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white; padding: 32px; border-radius: 12px; 
            max-width: 400px; width: 90%; max-height: 80vh; overflow-y: auto;
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        ">
            <h3>${title}</h3>
            ${contentHTML}
            <div style="margin-top: 24px; display: flex; gap: 12px; justify-content: flex-end;">
                <button id="modalCancel" style="
                    padding: 10px 20px; background: #6b7280; color: white; 
                    border: none; border-radius: 6px; cursor: pointer;
                ">Cancel</button>
                <button id="modalSubmit" style="
                    padding: 10px 20px; background: #3b82f6; color: white; 
                    border: none; border-radius: 6px; cursor: pointer;
                ">Save</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const submitBtn = modal.querySelector('#modalSubmit');
    const cancelBtn = modal.querySelector('#modalCancel');
    const form = modal.querySelector('form');
    
    submitBtn.onclick = () => {
        if (form) {
            const formData = new FormData(form);
            const student = Object.fromEntries(formData);
            onSubmit(student);
        }
        modal.remove();
    };
    cancelBtn.onclick = () => modal.remove();
    
    // ESC key
    modal.onkeydown = (e) => { if (e.key === 'Escape') modal.remove(); };
    modal.focus();
}

function renderTable(students) {
    tableBody.innerHTML = '';
    students.forEach(student => {
        const row = document.createElement('tr');
        row.dataset.studentId = student.id;
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.strand}</td>
            <td>${student.section}</td>
            <td>
                <button class="edit-btn">EDIT</button>
                <button class="delete-btn">DELETE</button>
            </td>
        `;
        
        // Attach listeners
        row.querySelector('.edit-btn').onclick = () => openEditModal(student);
        row.querySelector('.delete-btn').onclick = () => deleteStudent(student.id);
        
        tableBody.appendChild(row);
    });
}

// Add student
addBtn.onclick = () => {
    showModal(
        'Add New Student',
        `
            <form>
                <div style="margin-bottom: 16px;">
                    <label>Student ID: <input name="id" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Name: <input name="name" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>

                <div style="margin-bottom: 16px;">
                    <label>Section: <input name="section" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Strand: 
                        <select name="strand" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;">
                            <option value="">Select Strand</option>
                            <option value="STEM">STEM</option>
                            <option value="ABM">ABM</option>
                            <option value="GAS">GAS</option>
                            <option value="HUMSS">HUMSS</option>
                            <option value="TVL">TVL</option>
                            <option value="Sports">Sports</option>
                            <option value="Arts & Design">Arts & Design</option>
                        </select>
                    </label>
                </div>

            </form>
        `,
        (student) => {
            try {
                API.saveStudent(student);
                renderTable(API.loadStudents());
                showToast(`Student ${student.name} added successfully!`);
            } catch (error) {
                showError(error.message);
            }
        }
    );
};

// Edit student
function openEditModal(student) {
    showModal(
        'Edit Student',
        `
            <form>
                <div style="margin-bottom: 16px;">
                    <label>Student ID: <input name="id" value="${student.id}" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Name: <input name="name" value="${student.name}" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>

                <div style="margin-bottom: 16px;">
                    <label>Section: <input name="section" value="${student.section}" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;"></label>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Strand: 
                        <select name="strand" required style="width: 100%; padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; margin-top: 4px;">
                            <option value="">Select Strand</option>
                            <option value="STEM" ${student.strand === 'STEM' ? 'selected' : ''}>STEM</option>
                            <option value="ABM" ${student.strand === 'ABM' ? 'selected' : ''}>ABM</option>
                            <option value="GAS" ${student.strand === 'GAS' ? 'selected' : ''}>GAS</option>
                            <option value="HUMSS" ${student.strand === 'HUMSS' ? 'selected' : ''}>HUMSS</option>
                            <option value="TVL" ${student.strand === 'TVL' ? 'selected' : ''}>TVL</option>
                            <option value="Sports" ${student.strand === 'Sports' ? 'selected' : ''}>Sports</option>
                            <option value="Arts & Design" ${student.strand === 'Arts & Design' ? 'selected' : ''}>Arts & Design</option>
                        </select>
                    </label>
                </div>

            </form>
        `,
        (updatedStudent) => {
            try {
                API.saveStudent(updatedStudent);
                renderTable(API.loadStudents());
                showToast(`Student ${updatedStudent.name} updated!`);
            } catch (error) {
                showError(error.message);
            }
        }
    );
}

// Delete student
function deleteStudent(id) {
    if (confirm('Delete this student and all their attendance records?')) {
        try {
            API.deleteStudent(id);
            renderTable(API.loadStudents());
            showToast('Student deleted successfully!');
        } catch (error) {
            showError(error.message);
        }
    }
}

// Init on load
window.addEventListener('load', () => {
    renderTable(API.loadStudents());
});
