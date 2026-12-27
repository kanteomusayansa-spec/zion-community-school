// =====================================
// ZION COMMUNITY SCHOOL
// MAIN JAVASCRIPT
// =====================================


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".navbar a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar && menuToggle) {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = "☰";

        }

    });

});


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// =====================================
// SUPABASE CONNECTION
// ZION COMMUNITY SCHOOL
// =====================================

const SUPABASE_URL = "https://gzypmfsjrdjdanzbartj.supabase.co";

const SUPABASE_KEY = "sb_publishable_IEwrhsFNXXdAJAR-gKZO6g_qUgY_OXE";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =====================================
// ADMISSIONS FORM SUBMISSION
// ZION COMMUNITY SCHOOL
// =====================================

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = admissionForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        const application = {
            student_name: document.getElementById("learnerName").value.trim(),
            date_of_birth: document.getElementById("dob").value,
            gender: document.getElementById("gender").value,
            class_applying_for: document.getElementById("classApplying").value,
            parent_name: document.getElementById("parentName").value.trim(),
            phone: document.getElementById("parentPhone").value.trim(),
            email: document.getElementById("parentEmail").value.trim() || null,
            previous_school: document.getElementById("previousSchool").value.trim() || null,
            additional_information: document.getElementById("message").value.trim() || null
        };

        try {

            const { error } = await supabaseClient
                .from("admissions")
                .insert([application]);

            if (error) {
                throw error;
            }

            alert("Thank you! Your admission application has been submitted successfully.");

            admissionForm.reset();

        } catch (error) {

            console.error("Admission submission error:", error);

            alert("Submission failed: " + error.message);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Application";

        }

    });

}
// =====================================
// CONTACT FORM SUBMISSION
// ZION COMMUNITY SCHOOL
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = document.getElementById("contactSubmit");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        const contactMessage = {
            full_name: contactForm.querySelector('input[type="text"]').value.trim(),
            email: contactForm.querySelector('input[type="email"]').value.trim(),
            subject: document.getElementById("contactSubject").value.trim(),
            message: document.getElementById("contactMessage").value.trim()
        };

        try {

            const { error } = await supabaseClient
                .from("contact_messages")
                .insert([contactMessage]);

            if (error) {
                throw error;
            }

            alert("Thank you! Your message has been sent successfully.");

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            alert("Message failed: " + error.message);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

}

