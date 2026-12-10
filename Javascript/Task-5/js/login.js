
// Login form handling

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Read registered users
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

        // Save migrated accounts
        if (users.length > 0) {
            localStorage.setItem("registeredUsers", JSON.stringify(users));
            localStorage.removeItem("registeredUser");
        }

    } catch (error) {
        message.textContent = "Error reading saved accounts.";
        message.style.color = "red";
        console.error(error);
        return;
    }

    console.log("Available registered users:", users);

    if (users.length === 0) {
        message.textContent = "No account found. Please register first.";
        message.style.color = "red";
        return;
    }

    // Find matching email
    const user = users.find(function(account) {
        return account.email.toLowerCase() === email;
    });

    if (user && user.password === password) {

        message.textContent = "Login successful! Redirecting...";
        message.style.color = "green";

        localStorage.setItem("loggedInUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        console.log("Login successful:", user.name);

        setTimeout(function() {
            window.location.href = "home.html";
        }, 1000);

    } else {
        message.textContent = "Invalid email or password.";
        message.style.color = "red";
    }
});
