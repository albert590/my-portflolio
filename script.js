

// Contact form setup

const form = document.getElementById("contactForm");
const success = document.getElementById("success");

// Save submitted contact data to local storage and show confirmation
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const userData = {
        name,
        email,
        message
    };

    localStorage.setItem("contactData", JSON.stringify(userData));
    success.textContent = `Thank you ${name || 'visitor'}! Your message has been saved.`;

    form.reset();
});

// =======================================
// Theme toggle setup
// =======================================
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light Mode";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "☀️ Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌙 Dark Mode";
        }
    });
}

// =======================================
// Navigation smooth scrolling
// =======================================
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// =======================================
// Scroll spy navigation highlighting
// =======================================
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
});