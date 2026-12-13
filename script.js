// Files inside your main minecraft/ folder
const MY_FILES = [
    {
        name: "Minecraft.pdf",
        category: "pdf",
        badge: "PDF",
        iconClass: "pdf",
        typeLabel: "Minecraft Build Guide (15 pages)",
        path: "Minecraft.pdf",
        openLabel: "Open PDF ↗"
    },
    {
        name: "MyFile.pdf",
        category: "pdf",
        badge: "PDF",
        iconClass: "pdf",
        typeLabel: "PDF Document",
        path: "MyFile.pdf",
        openLabel: "Open File ↗"
    },
    {
        name: "MyDocx.docx",
        category: "documents",
        badge: "DOCX",
        iconClass: "word",
        typeLabel: "Word Document",
        path: "MyDocx.docx",
        openLabel: "Open File ↗"
    },
    {
        name: "image1.jpg",
        category: "images",
        badge: "IMG",
        iconClass: "image",
        typeLabel: "Image File",
        path: "image1.jpg",
        openLabel: "View Image ↗"
    },
    {
        name: "MyVideo.mp4",
        category: "videos",
        badge: "MP4",
        iconClass: "video",
        typeLabel: "Video File",
        path: "MyVideo.mp4",
        openLabel: "Play Video ↗"
    },
    {
        name: "MyMusic.mp3",
        category: "music",
        badge: "MP3",
        iconClass: "music",
        typeLabel: "Audio File",
        path: "MyMusic.mp3",
        openLabel: "Play Music ↗"
    }
];

const CATEGORY_LABELS = {
    all: "My Uploaded Files",
    pdf: "PDF Files",
    documents: "Documents",
    images: "Images",
    videos: "Videos",
    music: "Music"
};

// State
let activeCategory = "all";

// DOM Elements
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const fileGrid = document.getElementById("fileGrid");
const fileCount = document.getElementById("fileCount");
const sectionTitle = document.getElementById("sectionTitle");
const emptyState = document.getElementById("emptyState");
const categoryButtons = document.querySelectorAll(".category");
const navLinks = document.querySelectorAll(".nav-filter");

// --- Dark & Light Mode ---
function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("myfile_hub_theme", theme);

    if (theme === "light") {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀️ Light Mode";
    }
}

const savedTheme = localStorage.getItem("myfile_hub_theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

// --- Filtering & Rendering ---
function setCategory(category) {
    activeCategory = category;
    sectionTitle.textContent = CATEGORY_LABELS[category] || "My Uploaded Files";

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.category === category);
    });

    renderFiles();
}

function renderFiles() {
    const query = searchInput.value.trim().toLowerCase();
    clearSearch.hidden = query.length === 0;

    const filtered = MY_FILES.filter((file) => {
        const matchesCategory =
            activeCategory === "all" || file.category === activeCategory;
        const matchesSearch =
            !query ||
            file.name.toLowerCase().includes(query) ||
            file.typeLabel.toLowerCase().includes(query) ||
            file.badge.toLowerCase().includes(query) ||
            file.path.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    fileGrid.innerHTML = "";
    fileCount.textContent = `${filtered.length} ${filtered.length === 1 ? "file" : "files"}`;

    if (filtered.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    filtered.forEach((file) => {
        const card = document.createElement("article");
        card.className = "file-card";

        const icon = document.createElement("div");
        icon.className = `file-icon ${file.iconClass}`;
        icon.textContent = file.badge;

        const title = document.createElement("h3");
        title.textContent = file.name;

        const typeText = document.createElement("p");
        typeText.className = "file-type";
        typeText.textContent = file.typeLabel;

        const pathText = document.createElement("div");
        pathText.className = "file-path";
        pathText.textContent = file.path;

        const actions = document.createElement("div");
        actions.className = "file-actions";

        const openLink = document.createElement("a");
        openLink.href = file.path;
        openLink.target = "_blank";
        openLink.rel = "noopener noreferrer";
        openLink.textContent = file.openLabel || "Open ↗";

        const downloadLink = document.createElement("a");
        downloadLink.href = file.path;
        downloadLink.download = file.name;
        downloadLink.className = "secondary-link";
        downloadLink.textContent = "Download ↓";

        actions.appendChild(openLink);
        actions.appendChild(downloadLink);

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(typeText);
        card.appendChild(pathText);
        card.appendChild(actions);

        fileGrid.appendChild(card);
    });
}

// Event Listeners
searchInput.addEventListener("input", renderFiles);

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    renderFiles();
    searchInput.focus();
});

categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        setCategory(btn.dataset.category);
    });
});

navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        setCategory(link.dataset.category);
    });
});

// Initial render
renderFiles();
