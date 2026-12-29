const form = document.getElementById("application-form");
const list = document.getElementById("application-list");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const company = document.getElementById("company").value;
    const position = document.getElementById("position").value;
    const status = document.getElementById("status").value;

    const item = document.createElement("li");
    item.textContent = `${company} - ${position} - ${status}`;

    list.appendChild(item);
    form.reset();
});
