// ===============================
// MOBILE NAV TOGGLE
// ===============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = hamburger.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = hamburger.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    });
});


// ===============================
// TYPING EFFECT (DEV STYLE)
// ===============================

const typingText = [
    "modern websites",
    "responsive interfaces",
    "interactive experiences",
    "clean user interfaces"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const target = document.getElementById("typing");
    if (!target) return;

    const current = typingText[index];

    if (isDeleting) {
        target.textContent = current.substring(0, charIndex--);
    } else {
        target.textContent = current.substring(0, charIndex++);
    }

    // Pause at full text
    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        return setTimeout(typeEffect, 1200);
    }

    // Move to next word
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % typingText.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 90);
}

typeEffect();


// ===============================
// SCROLL REVEAL (SMOOTHER)
// ===============================

const revealElements = document.querySelectorAll(
    ".projects, .skills, .services, .about, .contact"
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target); // animate once
        }
    });
}, {
    threshold: 0.2
});

revealElements.forEach(el => observer.observe(el));


// ===============================
// NAV ACTIVE LINK ON SCROLL
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ===============================
// SCROLL PROGRESS BAR (ADVANCED TOUCH)
// ===============================

const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "3px";
progressBar.style.background = "#f43f5e";
progressBar.style.zIndex = "2000";
progressBar.style.width = "0%";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;
    progressBar.style.width = progress + "%";
});