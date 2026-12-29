const form = document.getElementById("application-form");
const list = document.getElementById("application-list");
const clearAll = document.getElementById("clear-all");

let applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
);

let draggedIndex = null;

function saveApplications() {
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

function renderApplications() {
    list.innerHTML = "";

    applications.forEach(function(application, index) {
        const item = document.createElement("li");
        item.draggable = true;

        // Drag handle
        const handle = document.createElement("span");
        handle.className = "drag-handle";
        handle.textContent = "⠿";

        // Application information
        const details = document.createElement("div");
        details.className = "application-details";

        const info = document.createElement("strong");
        info.textContent = `${application.company} - ${application.position}`;

        const status = document.createElement("span");
        status.className = "application-status";
        status.textContent = application.status;

        const date = document.createElement("span");
        date.className = "application-date";
        date.textContent = application.dateAdded
            ? "Added " + new Date(application.dateAdded).toLocaleDateString()
            : "Date unknown";

        details.append(info, status, date);

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            applications.splice(index, 1);
            saveApplications();
            renderApplications();
        });

        // Drag and drop
        item.addEventListener("dragstart", function(event) {
            draggedIndex = index;
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", String(index));
            item.classList.add("dragging");
        });

        item.addEventListener("dragover", function(event) {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            item.classList.add("drag-over");
        });

        item.addEventListener("dragleave", function() {
            item.classList.remove("drag-over");
        });

        item.addEventListener("drop", function(event) {
            event.preventDefault();

            if (draggedIndex === null || draggedIndex === index) {
                item.classList.remove("drag-over");
                return;
            }

            const moved = applications.splice(draggedIndex, 1)[0];
            applications.splice(index, 0, moved);

            draggedIndex = null;
            saveApplications();
            renderApplications();
        });

        item.addEventListener("dragend", function() {
            draggedIndex = null;

            list.querySelectorAll("li").forEach(function(row) {
                row.classList.remove("dragging", "drag-over");
            });
        });

        item.append(handle, details, deleteButton);
        list.appendChild(item);
    });
}

// Add new application
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const application = {
        company: document.getElementById("company").value,
        position: document.getElementById("position").value,
        status: document.getElementById("status").value,
        dateAdded: new Date().toISOString()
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

renderApplications();
