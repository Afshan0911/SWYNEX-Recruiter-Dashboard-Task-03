
// ==================================
// 1. SELECT HTML ELEMENTS
// ==================================

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const openCount = document.getElementById("openCount");
const closedCount = document.getElementById("closedCount");

const applicationTable = document.getElementById("applicationTable");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const roleFilter = document.getElementById("roleFilter");
const message = document.getElementById("message");

const reviewPanel = document.getElementById("reviewPanel");
const reviewDetails = document.getElementById("reviewDetails");
const closeReview = document.getElementById("closeReview");

let applications = [];


// ==================================
// 2. READ CSV FILE
// ==================================

async function loadApplications() {

    try {

        const response = await fetch("./data/practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file not found!");
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);

        const headers = rows[0].split(",").map(h => h.trim());

        const requiredFields = [
            "application_id",
            "role",
            "status",
            "submitted_date",
            "reviewer_role"
        ];

        if (!requiredFields.every(field => headers.includes(field))) {
            throw new Error("CSV columns are incorrect!");
        }

        const validStatuses = ["pending", "open", "closed"];

        const records = [];

        for (let i = 1; i < rows.length; i++) {

            if (!rows[i].trim()) continue;

            const values = rows[i].split(",");

            if (values.length !== headers.length) {
                console.warn("Invalid row:", i + 1);
                continue;
            }

            const record = {};

            headers.forEach((header, index) => {
                record[header] = values[index].trim();
            });

            if (
                !record.application_id ||
                !record.role ||
                !record.status ||
                !record.submitted_date ||
                !record.reviewer_role
            ) {
                console.warn("Missing data:", i + 1);
                continue;
            }

            if (!validStatuses.includes(record.status)) {
                console.warn("Invalid status:", i + 1);
                continue;
            }

            records.push(record);
        }

        // Check duplicate application IDs

        const ids = new Set();

        for (const record of records) {

            if (ids.has(record.application_id)) {
                throw new Error("Duplicate application ID found!");
            }

            ids.add(record.application_id);
        }

        applications = records;

        updateStatistics();
        displayApplications(applications);

        message.textContent = applications.length === 0
            ? "No valid applications found."
            : "";

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load applications: " + error.message;

        applications = [];

        updateStatistics();
        displayApplications([]);
    }
}


// ==================================
// 3. UPDATE DASHBOARD COUNTS
// ==================================

function updateStatistics() {

    totalCount.textContent = applications.length;

    pendingCount.textContent =
        applications.filter(app => app.status === "pending").length;

    openCount.textContent =
        applications.filter(app => app.status === "open").length;

    closedCount.textContent =
        applications.filter(app => app.status === "closed").length;
}


// ==================================
// 4. DISPLAY APPLICATION TABLE
// ==================================

function displayApplications(data) {

    applicationTable.innerHTML = "";

    if (data.length === 0) {

        applicationTable.innerHTML = `
            <tr>
                <td colspan="6">No applications found.</td>
            </tr>
        `;

        return;
    }

    data.forEach(app => {

        const row = document.createElement("tr");

        const fields = [
            app.application_id,
            app.role,
            app.status,
            app.submitted_date,
            app.reviewer_role
        ];

        fields.forEach((value, index) => {

            const cell = document.createElement("td");

            if (index === 2) {

                const badge = document.createElement("span");

                badge.className = "status " + app.status;
                badge.textContent = app.status;

                cell.appendChild(badge);

            } else {

                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const button = document.createElement("button");

        button.className = "view-btn";
        button.textContent = "Review";

        button.addEventListener("click", () => {
            reviewApplication(app.application_id);
        });

        actionCell.appendChild(button);

        row.appendChild(actionCell);

        applicationTable.appendChild(row);
    });
}


// ==================================
// 5. SEARCH AND FILTER
// ==================================

function filterApplications() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;
    const selectedRole = roleFilter.value;

    const filtered = applications.filter(app => {

        const matchesSearch =
            app.application_id.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            app.status === selectedStatus;

        const matchesRole =
            selectedRole === "all" ||
            app.role === selectedRole;

        return matchesSearch && matchesStatus && matchesRole;
    });

    displayApplications(filtered);
}


// Search event

searchInput.addEventListener("input", filterApplications);


// Status filter event

statusFilter.addEventListener("change", filterApplications);


// Role filter event

roleFilter.addEventListener("change", filterApplications);


// ==================================
// 6. REVIEW APPLICATION DETAILS
// ==================================

function reviewApplication(applicationId) {

    const app = applications.find(
        item => item.application_id === applicationId
    );

    if (!app) return;

    reviewDetails.innerHTML = "";

    const details = [
        ["Application ID", app.application_id],
        ["Role", app.role],
        ["Status", app.status],
        ["Submitted Date", app.submitted_date],
        ["Reviewer Role", app.reviewer_role]
    ];

    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = label + ": ";

        paragraph.appendChild(strong);

        paragraph.appendChild(
            document.createTextNode(value)
        );

        reviewDetails.appendChild(paragraph);
    });

    reviewPanel.classList.add("visible");

    reviewPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==================================
// 7. CLOSE REVIEW PANEL
// ==================================

closeReview.addEventListener("click", () => {

    reviewPanel.classList.remove("visible");

});


// ==================================
// 8. START THE DASHBOARD
// ==================================

loadApplications();
