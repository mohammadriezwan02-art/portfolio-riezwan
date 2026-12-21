
/* =====================================
   KONFIGURASI AKUN
===================================== */

const GITHUB_USERNAME = "mohammadriezwan02-art";

const LINKEDIN_URL =
    "https://www.linkedin.com/in/mohammad-riezwan-813a36418/";


/* =====================================
   PROFILE LINKS
===================================== */

function setupProfileLinks() {

    const githubURL =
        `https://github.com/${GITHUB_USERNAME}`;

    const links = {
        "github-link": githubURL,
        "all-projects": githubURL,
        "contact-github": githubURL,
        "linkedin-link": LINKEDIN_URL,
        "contact-linkedin": LINKEDIN_URL
    };

    Object.entries(links).forEach(([id, url]) => {

        const element = document.getElementById(id);

        if (element) {
            element.href = url;
        }

    });

}


/* =====================================
   GITHUB PROJECTS
===================================== */

async function loadGitHubProjects() {

    const container =
        document.getElementById("projects-container");

    const countElement =
        document.getElementById("project-count");

    if (!container) return;

    container.innerHTML =
        "<p>Memuat proyek GitHub...</p>";

    try {

        const response = await fetch("./projects.json", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Gagal mengambil projects.json");
        }

        const projects = await response.json();

        if (!Array.isArray(projects)) {
            throw new Error("Format data proyek tidak valid.");
        }

        container.replaceChildren();

        if (countElement) {
            countElement.textContent = projects.length;
        }

        if (projects.length === 0) {

            container.textContent =
                "Belum ada repository publik.";

            return;
        }

        projects.forEach(project => {

            const card = document.createElement("article");

            card.className = "project-card reveal";

            const title = document.createElement("h3");
            title.textContent = project.name;

            const description = document.createElement("p");

            description.textContent =
                project.description ||
                "Belum ada deskripsi proyek.";

            const language = document.createElement("p");

            language.textContent =
                "⚙ Bahasa: " +
                (project.language || "Belum ditentukan");

            const link = document.createElement("a");

            link.href = project.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Lihat Repository ↗";

            card.append(
                title,
                description,
                language,
                link
            );

            container.appendChild(card);

        });

        observeRevealElements();

    } catch (error) {

        console.error("GitHub Projects Error:", error);

        container.textContent =
            "Gagal mengambil data proyek. Silakan coba lagi nanti.";

        if (countElement) {
            countElement.textContent = "0";
        }

    }

}


/* =====================================
   ANIMASI TEKS PROFESI
===================================== */

function startTypingAnimation() {

    const typingElement =
        document.getElementById("typing-text");

    if (!typingElement) return;

    const roles = [
        "Network Administrator",
        "Server Administrator",
        "IoT Enthusiast",
        "Cloud Computing Enthusiast",
        "Technology Learner"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function type() {

        const currentRole = roles[roleIndex];

        if (deleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        let delay = deleting ? 45 : 90;

        if (!deleting &&
            characterIndex === currentRole.length) {

            deleting = true;
            delay = 1800;

        } else if (deleting && characterIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            delay = 400;

        }

        setTimeout(type, delay);

    }

    type();

}


/* =====================================
   MOBILE NAVIGATION
===================================== */

function setupMobileMenu() {

    const toggle =
        document.getElementById("menu-toggle");

    const nav =
        document.getElementById("nav-links");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    document.addEventListener("click", event => {

        if (
            !nav.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            nav.classList.remove("open");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

let revealObserver;

function observeRevealElements() {

    const elements =
        document.querySelectorAll(".reveal:not(.visible)");

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    if (!revealObserver) {

        revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    }

    elements.forEach(element => {
        revealObserver.observe(element);
    });

}

function setupScrollReveal() {

    const elements = document.querySelectorAll(
        ".section-heading, .about-card, .skill-card, " +
        ".featured-card, .timeline-card, .contact-box, .stat-card"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    observeRevealElements();

}


/* =====================================
   BACK TO TOP
===================================== */

function setupBackToTop() {

    const button =
        document.getElementById("back-to-top");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =====================================
   ACTIVE NAVIGATION
===================================== */

function setupActiveNavigation() {

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });

}


/* =====================================
   INITIALIZE WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    setupProfileLinks();

    loadGitHubProjects();

    startTypingAnimation();

    setupMobileMenu();

    setupScrollReveal();

    setupBackToTop();

    setupActiveNavigation();

});
