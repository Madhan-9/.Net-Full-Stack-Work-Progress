
let userContainer = document.getElementById("userContainer");

let searchInput = document.getElementById("searchInput");

let genderFilter = document.getElementById("genderFilter");

let ageFilter = document.getElementById("ageFilter");

let departmentFilter = document.getElementById("departmentFilter");

let sortFilter = document.getElementById("sortFilter");

let prevBtn = document.getElementById("prevBtn");

let nextBtn = document.getElementById("nextBtn");

let pageNumber = document.getElementById("pageNumber");

let loadingMessage = document.getElementById("loadingMessage");

let errorMessage = document.getElementById("errorMessage");

let refreshBtn = document.getElementById("refreshBtn");

let userModal = document.getElementById("userModal");

let modalDetails = document.getElementById("modalDetails");

let closeModal = document.getElementById("closeModal");

let allUsers = [];

let filteredUsers = [];

let currentPage = 1;

let usersPerPage = 10;

async function fetchUsers() {

    loadingMessage.textContent = "Loading users...";

    errorMessage.textContent = "";

    userContainer.innerHTML = "";

    try {

        allUsers = [];

        let response = await fetch(
            "https://dummyjson.com/users?limit=10&skip=0"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch users");
        }

        let data = await response.json();

        allUsers = data.users;

        let total = data.total;

        for (let skip = 10; skip < total; skip += 10) {

            let nextResponse = await fetch(
                `https://dummyjson.com/users?limit=10&skip=${skip}`
            );

            if (!nextResponse.ok) {
                throw new Error("Unable to fetch remaining users");
            }

            let nextData = await nextResponse.json();

            allUsers = allUsers.concat(nextData.users);

        }
        console.log("Users fetched successfully!");
        console.log(allUsers);

        loadingMessage.textContent = "";

        currentPage = 1;

        displayStatistics();

        displayDepartments();

        displayUsers();

    }

    catch (error) {

        console.log(error);

        loadingMessage.textContent = "";

        errorMessage.textContent =
            "Unable to load users. Please try again!";

    }

}

function displayStatistics() {

    let maleCount = allUsers.filter(function(user) {
        return user.gender === "male";
    }).length;

    let femaleCount = allUsers.filter(function(user) {
        return user.gender === "female";
    }).length;

    let departments = [];

    allUsers.forEach(function(user) {

        let department = user.company.department;

        if (!departments.includes(department)) {
            departments.push(department);
        }

    });

    document.getElementById("totalUsers").textContent =
        allUsers.length;

    document.getElementById("maleUsers").textContent =
        maleCount;

    document.getElementById("femaleUsers").textContent =
        femaleCount;

    document.getElementById("totalDepartments").textContent =
        departments.length;

    let departmentStats = document.getElementById("departmentStats");

    departmentStats.innerHTML = "";

    departments.forEach(function(department) {

        let count = allUsers.filter(function(user) {
            return user.company.department === department;
        }).length;

        let div = document.createElement("div");

        div.className = "department-item";

        div.textContent = department + ": " + count;

        departmentStats.appendChild(div);

    });

}

function displayDepartments() {

    departmentFilter.innerHTML =
        '<option value="all">All Departments</option>';

    let departments = [];

    allUsers.forEach(function(user) {

        let department = user.company.department;

        if (!departments.includes(department)) {
            departments.push(department);
        }

    });

    departments.forEach(function(department) {

        let option = document.createElement("option");

        option.value = department;

        option.textContent = department;

        departmentFilter.appendChild(option);

    });

}


function displayUsers() {

    userContainer.innerHTML = "";

    let searchValue = searchInput.value.toLowerCase().trim();

    let genderValue = genderFilter.value;

    let ageValue = ageFilter.value;

    let departmentValue = departmentFilter.value;

    let sortValue = sortFilter.value;

    filteredUsers = allUsers.filter(function(user) {

        let fullName =
            user.firstName.toLowerCase() + " " +
            user.lastName.toLowerCase();

        let searchMatch =
            fullName.includes(searchValue);

        let genderMatch =
            genderValue === "all" ||
            user.gender === genderValue;

        let ageMatch = true;

        if (ageValue === "above") {
            ageMatch = user.age > 30;
        }

        if (ageValue === "below") {
            ageMatch = user.age < 30;
        }

        let departmentMatch =
            departmentValue === "all" ||
            user.company.department === departmentValue;

        return searchMatch &&
               genderMatch &&
               ageMatch &&
               departmentMatch;

    });

    if (sortValue === "nameAsc") {

        filteredUsers.sort(function(a, b) {
            return a.firstName.localeCompare(b.firstName);
        });

    }

    else if (sortValue === "nameDesc") {

        filteredUsers.sort(function(a, b) {
            return b.firstName.localeCompare(a.firstName);
        });

    }

    else if (sortValue === "ageAsc") {

        filteredUsers.sort(function(a, b) {
            return a.age - b.age;
        });

    }

    else if (sortValue === "ageDesc") {

        filteredUsers.sort(function(a, b) {
            return b.age - a.age;
        });

    }
    let totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
    }

    let startIndex = (currentPage - 1) * usersPerPage;

    let endIndex = startIndex + usersPerPage;

    let currentUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );
    if (filteredUsers.length === 0) {

        userContainer.textContent = "No users found!";

    }


    currentUsers.forEach(function(user) {

        let container = document.createElement("div");

        let image = document.createElement("img");

        let textContainer = document.createElement("div");

        let name = document.createElement("h3");

        let id = document.createElement("p");

        let age = document.createElement("p");

        let gender = document.createElement("p");

        let email = document.createElement("p");

        let phone = document.createElement("p");

        let address = document.createElement("p");

        let company = document.createElement("p");

        let viewButton = document.createElement("button");

        container.className = "user-card";

        textContainer.className = "user-info";

        image.src = user.image;

        image.alt = user.firstName;

        name.textContent =
            user.firstName + " " + user.lastName;

        id.textContent = "User ID: " + user.id;

        age.textContent = "Age: " + user.age;

        gender.textContent = "Gender: " + user.gender;

        email.textContent = "Email: " + user.email;

        phone.textContent = "Phone: " + user.phone;

        address.textContent =
            "Address: " + user.address.address +
            ", " + user.address.city;

        company.textContent =
            "Company: " + user.company.name;

        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", function() {

            showUserDetails(user);

        });
        userContainer.appendChild(container);

        container.appendChild(image);

        container.appendChild(textContainer);

        textContainer.appendChild(name);

        textContainer.appendChild(id);

        textContainer.appendChild(age);

        textContainer.appendChild(gender);

        textContainer.appendChild(email);

        textContainer.appendChild(phone);

        textContainer.appendChild(address);

        textContainer.appendChild(company);

        textContainer.appendChild(viewButton);

    });

    pageNumber.textContent =
        "Page " + currentPage + " of " + totalPages;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled =
        currentPage === totalPages || totalPages === 0;

}


function showUserDetails(user) {

    modalDetails.innerHTML = "";

    let image = document.createElement("img");

    image.src = user.image;

    image.alt = user.firstName;

    image.className = "modal-user-image";

    modalDetails.appendChild(image);

    let details = [

        "User ID: " + user.id,

        "First Name: " + user.firstName,

        "Last Name: " + user.lastName,

        "Age: " + user.age,

        "Gender: " + user.gender,

        "Email: " + user.email,

        "Phone: " + user.phone,

        "Address: " + user.address.address,

        "City: " + user.address.city,

        "State: " + user.address.state,

        "Country: " + user.address.country,

        "Company: " + user.company.name,

        "Department: " + user.company.department,

        "Job Title: " + user.company.title

    ];

    details.forEach(function(detail) {

        let p = document.createElement("p");

        p.textContent = detail;

        modalDetails.appendChild(p);

    });


    userModal.style.display = "flex";

}

closeModal.addEventListener("click", function() {

    userModal.style.display = "none";

});

userModal.addEventListener("click", function(event) {

    if (event.target === userModal) {

        userModal.style.display = "none";

    }

});


searchInput.addEventListener("input", function() {

    currentPage = 1;

    displayUsers();

});

genderFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});


ageFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});

departmentFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});


sortFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});



prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

    }

});

nextBtn.addEventListener("click", function() {

    let totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

    }

});



refreshBtn.addEventListener("click", function() {

    searchInput.value = "";

    genderFilter.value = "all";

    ageFilter.value = "all";

    departmentFilter.value = "all";

    sortFilter.value = "default";

    currentPage = 1;

    fetchUsers();

});

fetchUsers();