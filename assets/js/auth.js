document.addEventListener('DOMContentLoaded', () => {
    const authContainer = document.getElementById('authContainer');
    if (!authContainer) return; // Only run on the login page

    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const confirmPasswordField = document.querySelector('.field.confirm-password');
    const authForm = document.getElementById('authForm');
    
    // --- UI LOGIC ---

    loginTab.addEventListener('click', () => {
        authContainer.classList.add('login-view');
        authContainer.classList.remove('signup-view');
        formTitle.textContent = 'Login';
        submitBtn.textContent = 'Login';
        document.getElementById('confirmPassword').required = false;
    });

    signupTab.addEventListener('click', () => {
        authContainer.classList.add('signup-view');
        authContainer.classList.remove('login-view');
        formTitle.textContent = 'Signup';
        submitBtn.textContent = 'Signup';
        document.getElementById('confirmPassword').required = true;
    });


    // --- AUTHENTICATION LOGIC ---

    // Initialize users in sessionStorage if it doesn't exist
    if (!sessionStorage.getItem("users")) {
        const defaultUsers = [{ email: "default@gmail.com", password: "123" }];
        sessionStorage.setItem("users", JSON.stringify(defaultUsers));
    }

    // Handle Form Submission
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const users = JSON.parse(sessionStorage.getItem("users"));
        const email = document.getElementById("authEmail").value;
        const password = document.getElementById("authPassword").value;

        // Check if we are in signup view
        if (authContainer.classList.contains('signup-view')) {
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            const existingUser = users.find((user) => user.email === email);
            if (existingUser) {
                alert("Email is already registered. Please try logging in.");
                return;
            }

            // Add the new user
            users.push({ email, password });
            sessionStorage.setItem("users", JSON.stringify(users));
            alert("Signup successful! You can now log in.");
            loginTab.click(); // Switch to the login form automatically

        } else { // We are in login view
            const user = users.find(
                (user) => user.email === email && user.password === password
            );

            if (user) {
                alert("Login Successful!");
                window.location.href = "index.html"; // Redirect to homepage
            } else {
                alert("Invalid email or password.");
            }
        }
    });
});