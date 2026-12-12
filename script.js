class ProjectCard extends HTMLElement {
    connectedCallback() {
        const name = this.getAttribute('name');
        const video = this.getAttribute('video');
        const brief = this.getAttribute('brief');
        const description = this.getAttribute('description');
        const url = this.getAttribute('url')
        this.innerHTML = `
        <a href="${url}" target="_blank">
            <div class="project-card">
                <video class="project-media" controls autoplay muted loop>
                    <source src="${video}">
                </video>
                <div class="project-content">
                    <h1 class="project-title">${name}</h1>
                    <h2 class="project-brief">${brief}</h2>
                    <p class="project-description">${description}</p>
                </div>
            </div>
        </a>
        `;
    }
}

customElements.define('project-card', ProjectCard)

fetch('projects.json')
    .then(response => response.json())
    .then(projects => {
        const container = document.getElementById('projects-container');

        container.innerHTML = projects.map(project => `
        <a href="${project.url}" target="_blank">
            <div class="project-card">
                <video class="project-media" controls autoplay muted loop>
                    <source src="${project.video}">
                </video>
                <div class="project-content">
                    <h1 class="project-title">${project.name}</h1>
                    <h2 class="project-brief">${project.brief}</h2>
                    <p class="project-description">${project.description}</p>
                    <div class="badge-container">
                        stack: ${project.stack}
                    </div>
                </div>
            </div>
        </a>
        `).join('');
    })
    .catch(error => console.error('Error loading projects:', error));