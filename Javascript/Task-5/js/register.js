
// Registration form handling

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    // Validate all fields
    if (!name || !email || !password || !confirmPassword) {
        message.textContent = "Please fill all fields.";
        message.style.color = "red";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        message.style.color = "red";
        return;
    }

    // Get existing users
    let users = [];

    try {
        const savedUsers = JSON.parse(localStorage.getItem("registeredUsers"));

        if (Array.isArray(savedUsers)) {
            users = savedUsers;
        } else if (savedUsers && savedUsers.email) {
            users = [savedUsers];
        }

        // Support old single-user storage
        const oldUser = JSON.parse(localStorage.getItem("registeredUser"));

        if (Array.isArray(oldUser)) {
            oldUser.forEach(function(user) {
                if (user.email && !users.some(u =>
                    u.email.toLowerCase() === user.email.toLowerCase()
                )) {
                    users.push(user);
                }
            });
        } else if (oldUser && oldUser.email) {
            if (!users.some(u =>
                u.email.toLowerCase() === oldUser.email.toLowerCase()
            )) {
                users.push(oldUser);
            }
        }

    } catch (error) {
        message.textContent = "Error reading saved accounts.";
        message.style.color = "red";
        console.error(error);
        return;
    }

    // Check duplicate email
    const userExists = users.some(function(user) {
        return user.email.toLowerCase() === email;
    });

    if (userExists) {
        message.textContent = "This email is already registered. Please login.";
        message.style.color = "red";
        return;
    }

    // Create new user
    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    // Save all users using the same key
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    localStorage.removeItem("registeredUser");

    message.textContent = "Registration successful! Redirecting to login...";
    message.style.color = "green";

    console.log("Registered users:", users);

    registerForm.reset();

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);
});
