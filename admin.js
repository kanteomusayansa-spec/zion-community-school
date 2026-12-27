// =====================================
// ZION COMMUNITY SCHOOL
// ADMIN DASHBOARD
// =====================================

const ADMIN_SUPABASE_URL = "https://gzypmfsjrdjdanzbartj.supabase.co";
const ADMIN_SUPABASE_KEY = "sb_publishable_IEwrhsFNXXdAJAR-gKZO6g_qUgY_OXE";

const adminsupabase = window.supabase.createClient(
    ADMIN_SUPABASE_URL,
    ADMIN_SUPABASE_KEY
);

// =====================================
// LOAD ADMISSION APPLICATIONS
// =====================================

async function loadApplications() {

    const { data, error } = await adminsupabase
        .from("admissions")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error loading applications:", error);
        alert("Could not load admission applications.");
        return;
    }
    console.log("Applications retrieved from Supabase:", data);
    console.log("Number of applications :", data.length);

    displayApplications(data);
    updateDashboard(data);
}


// =====================================
// DISPLAY APPLICATIONS IN TABLE
// =====================================

function displayApplications(applications) {

    const tableBody = document.querySelector("#admissionsTable tbody");

    if (!tableBody) {
        console.error("Admissions table body not found.");
        return;
    }

    tableBody.innerHTML = "";

    applications.forEach(application => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${application.id || ""}</td>
            <td>${application.student_name || ""}</td>
            <td>${application.date_of_birth || ""}</td>
            <td>${application.gender || ""}</td>
            <td>${application.class_applying_for || ""}</td>
            <td>${application.previous_school || ""}</td>
            <td>${application.parent_name || ""}</td>
            <td>${application.phone || ""}</td>
            <td>${application.address || ""}</td>
            <td>${application.relationship || ""}</td>
            <td>${application.created_at || ""}</td>
            <td>${application.additional_information || ""}</td>
            <td>${application.status || "Pending"}</td>
            
            
            
           
            
            
            
            
        `;

        tableBody.appendChild(row);

    });
}
// =====================================
// LOAD CONTACT MESSAGES
// =====================================

async function loadContactMessages() {

    const { data, error } = await adminsupabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error loading contact messages:", error);
        alert("Could not load contact messages.");
        return;
    }

    console.log("Contact messages retrieved:", data);

    displayContactMessages(data);
}


// =====================================
// DISPLAY CONTACT MESSAGES
// =====================================

function displayContactMessages(messages) {

    const tableBody = document.getElementById("contactMessagesBody");

    if (!tableBody) {
        console.error("Contact messages table body not found.");
        return;
    }

    tableBody.innerHTML = "";

    messages.forEach(message => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${message.id || ""}</td>
            <td>${message.full_name || ""}</td>
            <td>${message.email || ""}</td>
            <td>${message.subject || ""}</td>
            <td>${message.message || ""}</td>
            <td>${message.created_at || ""}</td>
        `;

        tableBody.appendChild(row);

    });
}

// =====================================
// UPDATE DASHBOARD STATISTICS
// =====================================

function updateDashboard(applications) {

    const total = applications.length;

    const pending = applications.filter(
        app => app.status === "Pending"
    ).length;

    const approved = applications.filter(
        app => app.status === "Approved"
    ).length;

    document.getElementById("totalApplications").textContent = total;

    document.getElementById("pendingApplications").textContent = pending;

    document.getElementById("approvedApplications").textContent = approved;
}

// =====================================
// LOAD DATA WHEN PAGE OPENS
// =====================================

//=====================================
//PROTECT ADMIN DASHBOARD
//=====================================

async function checkAdminAuth() {
    const {data: { session }, error } = await adminsupabase.auth.getSession();

    if (error || !session) {
        window.location.href = "login.html";
        return;
    }
// Only load applications after confirming login
    loadApplications();
    loadContactMessages();
}
// Run authentication check
checkAdminAuth();
// =====================================
// ADMIN LOGOUT
// =====================================

document.addEventListener("DOMContentLoaded", function () {
 const logoutBtn = document.getElementById("logoutBtn");

 if (!logoutBtn) {
    console.log("Logout button not found.");
    return;
    }
    logoutBtn.addEventListener("click", async function () {
        console.log("Logout button clicked.");


        const { error } = await adminsupabase.auth.signOut();

        if (error) {
            console.error("Logout error:", error);
            return;
        }
        alert("You have logged out successfully.");

        window.location.href = "login.html";

    });
});