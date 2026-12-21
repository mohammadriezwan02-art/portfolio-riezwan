
/* =================================
   KONFIGURASI AKUN
================================= */

const GITHUB_USERNAME = "mohammadriezwan02-art";

const LINKEDIN_URL =
    "https://www.linkedin.com/in/mohammad-riezwan-813a36418?utm_source=share_via&utm_content=profile&utm_medium=member_android";


/* =================================
   MENGHUBUNGKAN LINK PROFIL
================================= */

const githubProfile = `https://github.com/${GITHUB_USERNAME}`;

function setupProfileLinks() {
    const links = {
        "github-link": githubProfile,
        "all-projects": githubProfile,
        "contact-github": githubProfile,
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


/* =================================
   MENGAMBIL DATA PROJECTS.JSON
================================= */

async function loadGitHubProjects() {
    const container = document.getElementById("projects-container");

    if (!container) {
        console.error("Element projects-container tidak ditemukan.");
        return;
    }

    container.innerHTML = "<p>Memuat proyek GitHub...</p>";

    try {
        const response = await fetch("./projects.json", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("File projects.json tidak ditemukan.");
        }

        const projects = await response.json();

        container.replaceChildren();

        if (!Array.isArray(projects) || projects.length === 0) {
            container.textContent = "Belum ada proyek GitHub.";
            return;
        }

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.name;

            const description = document.createElement("p");
            description.textContent =
                project.description || "Belum ada deskripsi proyek.";

            const language = document.createElement("p");
            language.textContent =
                "Bahasa: " + (project.language || "Belum ditentukan");

            const link = document.createElement("a");
            link.href = project.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Lihat Repository →";

            card.append(title, description, language, link);

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Kesalahan:", error);

        container.textContent =
            "Gagal mengambil data proyek. Silakan coba lagi nanti.";
    }
}


/* =================================
   JALANKAN PROGRAM
================================= */

document.addEventListener("DOMContentLoaded", () => {
    setupProfileLinks();
    loadGitHubProjects();
});
