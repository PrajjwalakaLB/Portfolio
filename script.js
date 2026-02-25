/* script.js */

// ==========================================
// PORTFOLIO DATA (EDIT HERE IF NEEDED)
// ==========================================
let projectsData = [
    {
        id: 1,
        title: "Scene Text Detection",
        date: "Oct 2024",
        desc: "Developed a machine learning model to detect and recognize text from real-world images for automation purposes. Applied image processing and AI techniques to enhance text accuracy.",
        liveLink: "https://example.com/live-demo",
        githubLink: "https://github.com/Prajjwal004"
    },
    {
        id: 2,
        title: "3D Maze Game using Unity",
        date: "Apr 2024",
        desc: "Designed and programmed an interactive 3D maze game with multiple levels and time challenges using Unity and C# scripting. Focused on optimizing gameplay experience and level progression.",
        liveLink: "",
        githubLink: "https://github.com/Prajjwal004"
    },
    {
        id: 3,
        title: "Custom YouTube Clone",
        date: "Dec 2025",
        desc: "Developed a video platform clone, integrating custom JavaScript solutions and testing custom-made ad-blocking scripts.",
        liveLink: "https://example.com/yt-clone",
        githubLink: "https://github.com/Prajjwal004"
    },
    {
        id: 4,
        title: "Voice-Command Home Automation",
        date: "Nov 2025",
        desc: "Engineered an IoT automation system utilizing an ESP32 microcontroller to process and execute voice commands for smart home devices.",
        liveLink: "",
        githubLink: "https://github.com/Prajjwal004"
    }
];

// ==========================================
// RENDER & UI LOGIC
// ==========================================

const projectContainer = document.getElementById('project-container');

function renderProjects() {
    projectContainer.innerHTML = '';
    projectsData.forEach(proj => {
        const card = document.createElement('div');
        card.className = proj.liveLink ? 'project-card clickable' : 'project-card';
        
        let linksHtml = '<div class="project-links">';
        if (proj.liveLink) {
            linksHtml += `<a href="${proj.liveLink}" target="_blank" class="view-live">Live Demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
        } else {
            linksHtml += `<span></span>`; 
        }
        if (proj.githubLink) {
            linksHtml += `<a href="${proj.githubLink}" target="_blank" title="View Source Code"><i class="fa-brands fa-github"></i></a>`;
        }
        linksHtml += '</div>';

        card.innerHTML = `
            <button class="delete-btn" onclick="deleteProject(${proj.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
            <div class="project-content">
                <h3>${proj.title}</h3>
                <span class="date">${proj.date}</span>
                <p>${proj.desc}</p>
            </div>
            ${linksHtml}
        `;

        // Click anywhere on the card to open live link (excluding specific buttons)
        card.addEventListener('click', (e) => {
            if(!e.target.closest('.delete-btn') && !e.target.closest('.project-links')) {
                if(proj.liveLink) {
                    window.open(proj.liveLink, '_blank');
                }
            }
        });

        projectContainer.appendChild(card);
    });

    attachCursorEvents();
}

// Initial Render
renderProjects();

// Custom Cursor Logic
const cursorDot = document.getElementById("cursor-dot");
const cursorOutline = document.getElementById("cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

function attachCursorEvents() {
    document.querySelectorAll('a, button, .hidden-admin-btn, .project-card.clickable').forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(56, 189, 248, 0.1)';
        });
        link.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });
}
attachCursorEvents();

// Scroll Reveal Animation
const sections = document.querySelectorAll('.section-hidden');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-show');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// ==========================================
// HIDDEN ADMIN SYSTEM (Only you know the password)
// ==========================================

const adminBtn = document.getElementById('admin-login-btn');
const adminPanel = document.getElementById('admin-panel');
let isAdmin = false;

adminBtn.addEventListener('click', () => {
    if (!isAdmin) {
        const pass = prompt("Enter Admin Password:");
        if (pass === "prajjwal004") {
            isAdmin = true;
            document.body.classList.add('admin-mode');
            adminPanel.classList.remove('hidden');
            alert("Admin Mode Unlocked. You can now Add/Delete projects.");
        } else {
            alert("Access Denied.");
        }
    } else {
        isAdmin = false;
        document.body.classList.remove('admin-mode');
        adminPanel.classList.add('hidden');
    }
});

// Add Project Functionality
document.getElementById('add-project-btn').addEventListener('click', () => {
    const title = document.getElementById('new-proj-title').value;
    const date = document.getElementById('new-proj-date').value;
    const desc = document.getElementById('new-proj-desc').value;
    const liveLink = document.getElementById('new-proj-link').value;
    const githubLink = document.getElementById('new-proj-github').value;

    if (title && date && desc) {
        const newId = projectsData.length > 0 ? Math.max(...projectsData.map(p => p.id)) + 1 : 1;
        projectsData.push({ id: newId, title, date, desc, liveLink, githubLink });
        renderProjects();
        
        document.getElementById('new-proj-title').value = '';
        document.getElementById('new-proj-date').value = '';
        document.getElementById('new-proj-desc').value = '';
        document.getElementById('new-proj-link').value = '';
        document.getElementById('new-proj-github').value = '';
    } else {
        alert("Please fill at least the Title, Date, and Description fields.");
    }
});

// Delete Project Functionality (attached to global scope for inline HTML access)
window.deleteProject = function(id) {
    if (confirm("Delete this project?")) {
        projectsData = projectsData.filter(p => p.id !== id);
        renderProjects();
    }
};

// Export Data to update script.js
document.getElementById('export-data-btn').addEventListener('click', () => {
    const formattedData = JSON.stringify(projectsData, null, 4);
    
    const fileContent = `// Replace the 'projectsData' array in your script.js with this:\n\nlet projectsData = ${formattedData};`;
    
    const blob = new Blob([fileContent], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'updated_projects_data.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert("Downloaded text file. Open it and paste the contents over the projectsData array in your script.js file to save permanently.");
});