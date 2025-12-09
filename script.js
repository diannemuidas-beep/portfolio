// Register
const regForm = document.getElementById("registerForm");
if (regForm) {
    regForm.addEventListener("submit", function(e){
        e.preventDefault();

        let username = document.getElementById("reg-username").value;
        let email = document.getElementById("reg-email").value;
        let password = document.getElementById("reg-password").value;
        let error = document.getElementById("reg-error");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check existing username
        let exists = users.some(u => u.username === username);

        if (exists) {
            error.textContent = "Username already exists.";
            return;
        }

        users.push({ username, email, password });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");
        window.location.href = "login.html";
    });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        let username = document.getElementById("login-username").value;
        let password = document.getElementById("login-password").value;
        let error = document.getElementById("login-error");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = users.find(u => 
            (u.username === username || u.email === username) && 
            u.password === password
        );

        if (!user) {
            error.textContent = "Invalid username or password.";
            return;
        }

        // Save session
        localStorage.setItem("loggedInUser", username);

        alert("Login successful!");
        window.location.href = "homepage.html";
    });
}
