// Home page access control and logout

const loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
    alert("Please login first!");
    console.log("Access denied: User not logged in");
    window.location.href = "login.html";
} else {
    const session = JSON.parse(loggedInUser);

    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + session.name + "!";

    console.log("Home page accessed successfully");
    console.log("Welcome:", session.name);
    console.log("Email:", session.email);
}

// Logout user and return to login page
document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");
    console.log("User logged out successfully");
    window.location.href = "login.html";
});
