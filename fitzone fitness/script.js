// Contact Form
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const submitBtn = contactForm.querySelector("button[type='submit']");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.style.color = "#4caf50";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { "Accept": "application/json" }
        });

        if (response.ok) {
            formStatus.textContent = "Thank you! Your message has been received.";
            contactForm.reset();
        } else {
            throw new Error("Form submission failed");
        }
    } catch (error) {
        formStatus.style.color = "#f04a23";
        formStatus.textContent = "Something went wrong. Please email us directly or try again.";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        setTimeout(() => {
            formStatus.textContent = "";
        }, 6000);
    }
});


// Scroll Effect on Header
const header = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        header.style.background = "#000";
    } else {
        header.style.background = "rgba(0, 0, 0, 0.9)";
    }
});


// Mobile Menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navLinkItems = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close mobile menu when a link is tapped
navLinkItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// Highlight active nav link based on scroll position
const sections = document.querySelectorAll("main section[id]");

function setActiveLink() {
    let currentId = "";
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    navLinkItems.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);