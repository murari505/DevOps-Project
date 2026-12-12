
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

async function loadLeaveTypes() {
    try {
        const response = await fetch("/api/leave-types");
        const leaveTypes = await response.json();

        const select = document.getElementById("leaveType");

        leaveTypes.forEach((type) => {
            const option = document.createElement("option");
            option.value = type.id;
            option.textContent = type.name;
            select.appendChild(option);
        });
    } catch (error) {
        console.error("Error loading leave types:", error);
    }
}

const leaveForm = document.getElementById("leaveForm");

leaveForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const leave_type_id = document.getElementById("leaveType").value;
    const start_date = document.getElementById("startDate").value;
    const end_date = document.getElementById("endDate").value;
    const reason = document.getElementById("reason").value;

    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/leaves", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                leave_type_id,
                start_date,
                end_date,
                reason
            })
        });

        const data = await response.json();

        message.textContent = data.message || "Leave application submitted";

        if (response.ok) {
            leaveForm.reset();
        }
    } catch (error) {
        console.error("Leave application error:", error);
        message.textContent = "Unable to connect to server.";
    }
});

loadLeaveTypes();

