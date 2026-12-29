const form = document.getElementById("application-form");
const list = document.getElementById("application-list");
const clearAll = document.getElementById("clear-all");

// Load saved applications
let applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
);

// Save applications
function saveApplications() {
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

// Display all applications
function renderApplications() {
    list.innerHTML = "";

    applications.forEach(function(application, index) {
        const item = document.createElement("li");

        item.textContent = `${application.company} - ${application.position} - ${application.status} `;

        // Create individual delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            applications.splice(index, 1);
            saveApplications();
            renderApplications();
        });

        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

// Handle new applications
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const application = {
        company: document.getElementById("company").value,
        position: document.getElementById("position").value,
        status: document.getElementById("status").value
    };

    applications.push(application);

    saveApplications();
    renderApplications();
    form.reset();
});

// Clear all applications
clearAll.addEventListener("click", function() {
    if (confirm("Are you sure you want to delete all applications?")) {
        applications = [];
        saveApplications();
        renderApplications();
    }
});

// Display saved applications on page load
renderApplications();
