// Q2 – XMLHttpRequest GET and PATCH for employee status
const employeeEndpoint = "http://localhost:3002/employees";
const employeesContainer = document.getElementById("employees");
const errorMessage = document.getElementById("error");

function renderEmployees(employees) {
    employeesContainer.innerHTML = "";

    employees.forEach((employee) => {
        const row = document.createElement("article");
        row.className = "row";
        row.dataset.employeeId = employee.id;

        const name = document.createElement("strong");
        name.textContent = employee.name + " — ";

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = employee.status;

        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
        toggle.addEventListener("click", () => toggleEmployeeStatus(employee, status, toggle));

        row.append(name, status, document.createTextNode(" "), toggle);
        employeesContainer.appendChild(row);
    });
}

function toggleEmployeeStatus(employee, statusElement, button) {
    const oldStatus = employee.status;
    const newStatus = oldStatus === "active" ? "inactive" : "active";

    // Optimistic UI update: reflect the change immediately.
    employee.status = newStatus;
    statusElement.textContent = newStatus;
    button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
    errorMessage.textContent = "";

    const request = new XMLHttpRequest();
    request.open("PATCH", `${employeeEndpoint}/${employee.id}`);
    request.setRequestHeader("Content-Type", "application/json");

    request.onload = function () {
        if (request.status < 200 || request.status >= 300) {
            revert();
        }
    };
    request.onerror = revert;

    function revert() {
        employee.status = oldStatus;
        statusElement.textContent = oldStatus;
        button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
        errorMessage.textContent = "Update failed. Employee status was reverted.";
    }

    request.send(JSON.stringify({ status: newStatus }));
}

// Fetch employee records using XMLHttpRequest.
const getRequest = new XMLHttpRequest();
getRequest.open("GET", employeeEndpoint);
getRequest.onload = function () {
    if (getRequest.status >= 200 && getRequest.status < 300) {
        renderEmployees(JSON.parse(getRequest.responseText));
    } else {
        employeesContainer.textContent = "Unable to load employees.";
    }
};
getRequest.onerror = function () {
    employeesContainer.textContent = "Unable to connect to JSON Server.";
};
getRequest.send();
