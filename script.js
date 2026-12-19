
/* =================================
   KONFIGURASI AKUN
================================= */

// Ganti dengan username GitHub kamu
const GITHUB_USERNAME = "mohammadriezwan02-art";

// Ganti dengan link profil LinkedIn kamu
const LINKEDIN_URL = "https://www.linkedin.com/in/mohammad-riezwan-813a36418?utm_source=share_via&utm_content=profile&utm_medium=member_android";


/* =================================
   MENGHUBUNGKAN LINK PROFIL
================================= */

const githubProfile = `https://github.com/${GITHUB_USERNAME}`;

document.getElementById("github-link").href = githubProfile;
document.getElementById("all-projects").href = githubProfile;
document.getElementById("contact-github").href = githubProfile;

document.getElementById("linkedin-link").href = LINKEDIN_URL;
document.getElementById("contact-linkedin").href = LINKEDIN_URL;


/* =================================
   MENGAMBIL DATA REPOSITORY GITHUB
================================= */

async function loadGitHubProjects() {
    const container = document.getElementById("projects-container");

    container.innerHTML = "<p>Memuat proyek dari GitHub...</p>";

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=100&type=owner`
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data GitHub. Periksa username kamu.");
        }

        const repositories = await response.json();

        // Mengurutkan repository berdasarkan pembaruan terbaru
        repositories.sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );

        container.replaceChildren();

        if (repositories.length === 0) {
            container.textContent = "Belum ada repository publik.";
            return;
        }

        repositories.forEach(repo => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "Belum ada deskripsi proyek.";

            const language = document.createElement("p");
            language.textContent =
                "Bahasa: " + (repo.language || "Belum ditentukan");

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Lihat Repository →";

            card.append(title, description, language, link);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent =
            error.message + " Silakan coba lagi nanti.";
        console.error(error);
    }
}


/* =================================
   JALANKAN PROGRAM
================================= */

loadGitHubProjects();
