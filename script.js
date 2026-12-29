const form = document.getElementById("application-form");
const list = document.getElementById("application-list");

// Load previously saved applications
let applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
);

// Display all applications
function renderApplications() {
    list.innerHTML = "";

    applications.forEach(function(application) {
        const item = document.createElement("li");

        item.textContent = `${application.company} - ${application.position} - ${application.status}`;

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

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
    form.reset();
});

// Display saved applications when the page loads
renderApplications();
