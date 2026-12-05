
const API_URL = "/students";

const form = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const studentList = document.getElementById("student-list");
const message = document.getElementById("message");

const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

let editingId = null;

// Display messages
function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "red" : "green";
}

// GET - Fetch all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        studentList.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = student.id;

            const nameCell = document.createElement("td");
            nameCell.textContent = student.name;

            const ageCell = document.createElement("td");
            ageCell.textContent = student.age;

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => {
                editStudent(student);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            actionCell.append(editButton, deleteButton);
            row.append(idCell, nameCell, ageCell, actionCell);

            studentList.appendChild(row);
        });

    } catch (error) {
        showMessage(error.message, true);
    }
}

// POST and PUT - Add or update student
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);

    if (!name || !Number.isInteger(age) || age <= 0) {
        showMessage("Enter a valid name and age.", true);
        return;
    }

    const student = { name, age };

    const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

    const method = editingId ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        showMessage(
            editingId
                ? "Student updated successfully!"
                : "Student added successfully!"
        );

        resetForm();
        loadStudents();

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Prepare student details for editing
function editStudent(student) {
    editingId = student.id;

    nameInput.value = student.name;
    ageInput.value = student.age;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;
}

// Reset form
function resetForm() {
    editingId = null;
    form.reset();

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// DELETE - Remove student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        showMessage("Student deleted successfully!");
        loadStudents();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Load students when page opens
loadStudents();
