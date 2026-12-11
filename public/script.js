
const API_URL = "/students";

// Authentication elements
const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authName = document.getElementById("auth-name");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authSubmit = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");
const toggleAuth = document.getElementById("toggle-auth");
const logoutBtn = document.getElementById("logout-btn");
const userName = document.getElementById("user-name");

let isRegistering = false;
let token = null;

// Student elements
const form = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const studentList = document.getElementById("student-list");
const message = document.getElementById("message");

const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

let editingId = null;

// Authentication message
function showAuthMessage(text, isError = false) {
    authMessage.textContent = text;
    authMessage.style.color = isError ? "red" : "green";
}

// Student message
function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "red" : "green";
}

// Toggle between login and registration
toggleAuth.addEventListener("click", () => {
    isRegistering = !isRegistering;

    authTitle.textContent = isRegistering ? "Register" : "Login";
    authSubmit.textContent = isRegistering ? "Register" : "Login";

    authName.hidden = !isRegistering;
    authName.required = isRegistering;

    toggleAuth.textContent = isRegistering
        ? "Already have an account? Login"
        : "Don't have an account? Register";

    showAuthMessage("");
});

// Register and login
authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const endpoint = isRegistering ? "/register" : "/login";

    const data = {
        email: authEmail.value.trim(),
        password: authPassword.value
    };

    if (isRegistering) {
        data.name = authName.value.trim();
    }

    try {
        authSubmit.disabled = true;

        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Authentication failed");
        }

        if (isRegistering) {
            showAuthMessage("Registration successful! Please log in.");

            isRegistering = false;
            authForm.reset();

            authTitle.textContent = "Login";
            authSubmit.textContent = "Login";
            authName.hidden = true;
            authName.required = false;

            toggleAuth.textContent = "Don't have an account? Register";

        } else {
            token = result.token;

            userName.textContent = result.user.name;

            authSection.hidden = true;
            appSection.hidden = false;

            authForm.reset();

            loadStudents();
        }

    } catch (error) {
        showAuthMessage(error.message, true);

    } finally {
        authSubmit.disabled = false;
    }
});

// Logout
logoutBtn.addEventListener("click", () => {
    token = null;

    appSection.hidden = true;
    authSection.hidden = false;

    studentList.innerHTML = "";
    authForm.reset();
    resetForm();

    showAuthMessage("You have logged out successfully.");
});

// GET - Fetch all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const students = await response.json();

        if (!response.ok) {
            throw new Error(students.message || "Unable to load students");
        }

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
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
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
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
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
