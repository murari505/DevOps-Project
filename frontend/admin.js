const token = localStorage.getItem("token");

const message = document.getElementById("message");
const tableBody = document.getElementById("leaveRequests");

if (!token) {
    window.location.href = "login.html";
}

document.getElementById("logoutButton").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "login.html";
});

document.getElementById("refreshButton").addEventListener("click", loadRequests);

function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "#dc3545" : "#198754";
}

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value == null ? "" : String(value);
    row.appendChild(cell);
    return cell;
}

function formatDate(value) {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString();
}

async function loadRequests() {
    tableBody.replaceChildren();
    showMessage("Loading leave requests...");

    try {
        const response = await fetch("/api/admin/leaves", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return;
        }

        if (response.status === 403) {
            showMessage(
                "Access denied. Please log in using an account with the admin role.",
                true
            );
            tableBody.replaceChildren();
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || "Unable to load leave requests.");
        }

        if (!Array.isArray(data) || data.length === 0) {
            showMessage("No leave requests found.");
            return;
        }

        data.forEach(leave => {
            const row = document.createElement("tr");

            addCell(row, leave.id);
            addCell(row, leave.employee_name);
            addCell(row, leave.department);
            addCell(row, leave.leave_type);
            addCell(row, formatDate(leave.start_date));
            addCell(row, formatDate(leave.end_date));
            addCell(row, leave.reason);

            const statusCell = addCell(row, leave.status);
            statusCell.className = String(leave.status || "").toLowerCase();

            const actionCell = document.createElement("td");

            if (String(leave.status).toLowerCase() === "pending") {
                const approveButton = document.createElement("button");
                approveButton.textContent = "Approve";
                approveButton.className = "approve";
                approveButton.addEventListener("click", () => {
                    updateStatus(leave.id, "approve");
                });

                const rejectButton = document.createElement("button");
                rejectButton.textContent = "Reject";
                rejectButton.className = "reject";
                rejectButton.addEventListener("click", () => {
                    updateStatus(leave.id, "reject");
                });

                const buttonGroup = document.createElement("div");
                buttonGroup.className = "actions";
                buttonGroup.append(approveButton, rejectButton);
                actionCell.appendChild(buttonGroup);
            } else {
                actionCell.textContent = "No action needed";
            }

            row.appendChild(actionCell);
            tableBody.appendChild(row);
        });

        showMessage(`Loaded ${data.length} leave request(s).`);
    } catch (error) {
        console.error("Admin dashboard error:", error);
        showMessage(error.message || "Unable to connect to the server.", true);
    }
}

async function updateStatus(leaveId, action) {
    const actionLabel = action === "approve" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${actionLabel} leave request ${leaveId}?`)) {
        return;
    }

    try {
        showMessage(`Processing ${actionLabel} request ${leaveId}...`);

        const response = await fetch(
            `/api/admin/leaves/${encodeURIComponent(leaveId)}/${action}`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return;
        }

        if (response.status === 403) {
            showMessage("Access denied. Your account does not have admin permission.", true);
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || `Unable to ${actionLabel} leave.`);
        }

        showMessage(data.message || `Leave request ${actionLabel}d successfully.`);
        await loadRequests();
    } catch (error) {
        console.error("Leave status update error:", error);
        showMessage(error.message || "Unable to update leave status.", true);
    }
}

loadRequests();
