// =====================================
// ZION COMMUNITY SCHOOL
// ADMIN LOGIN
// =====================================

const SUPABASE_URL = "https://gzypmfsjrdjdanzbartj.supabase.co";

const SUPABASE_KEY = "sb_publishable_IEwrhsFNXXdAJAR-gKZO6g_qUgY_OXE";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Logging in...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        loginMessage.textContent = "Login failed. Check your email and password.";
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Login successful!";
    loginMessage.style.color = "green";

    window.location.href = "admin.html";
});