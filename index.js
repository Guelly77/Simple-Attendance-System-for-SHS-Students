const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");


// Show/Hide Password
togglePassword.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁️";
    }
});

// Load saved username
window.addEventListener("load", function() {
    const savedUser = localStorage.getItem("username");
    if (savedUser) {
        username.value = savedUser;
    }
});

// Handle Login
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = username.value.trim();
    const pass = password.value.trim();

    // Validation
    if (user === "" || pass === "") {
        alert("Please fill in all fields!");
        return;
    }

    // Save username
    localStorage.setItem("username", user);

    // Login success
    alert("Login successful! Welcome, " + user);

    // redirect to dashboard
    window.location.href = "dashboard.html";
    
    
});
