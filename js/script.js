// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Kiểm tra theme đã lưu trong localStorage
    const currentTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Load data from JSON file
    loadData();
});

// Function to load data from JSON and populate the page
async function loadData() {
    try {
        const response = await fetch('./data/info.json');
        if (!response.ok) {
            throw new Error('Không thể tải dữ liệu');
        }
        const data = await response.json();

        // Populate the page with data
        populatePage(data);
    } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
        showError('Không thể tải thông tin CV. Vui lòng thử lại sau.');
    }
}

// Function to populate page with data
function populatePage(data) {
    // Basic info
    document.getElementById('name').textContent = data.name;
    document.getElementById('title').textContent = data.title;
    document.getElementById('intro-text').textContent = data.intro;
    document.getElementById('footer-text').textContent = data.footerText;

    // Skills
    const skillsContainer = document.getElementById('skills-container');
    data.skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'skill';
        skillElement.textContent = skill;
        skillsContainer.appendChild(skillElement);
    });

    // Experience
    const experienceContainer = document.getElementById('experience-container');
    data.experience.forEach(exp => {
        const expElement = document.createElement('div');
        expElement.className = 'experience-item';
        expElement.innerHTML = `
            <p><strong>${exp.company} (${exp.period})</strong></p>
            <p>${exp.position} - ${exp.description}</p>
        `;
        experienceContainer.appendChild(expElement);
    });

    // Contact info
    const contactContainer = document.getElementById('contact-container');
    data.contact.forEach(contact => {
        const contactElement = document.createElement('div');
        contactElement.className = 'contact-item';
        
        let iconSvg = '';
        switch(contact.type) {
            case 'location':
                iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`;
                break;
            case 'phone':
                iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22 20.52 21.53 21 20.93 21H19.93C10.18 21 2 12.82 2 3.07V2.07C2 1.47 2.48 1 3.08 1H6.08C6.68 1 7.16 1.48 7.16 2.08C7.16 2.15 7.16 2.23 7.15 2.3C7.14 2.68 7.08 3.06 7.08 3.45C7.08 4.25 7.28 5.03 7.44 5.81C7.56 6.31 7.3 6.82 6.84 7.12L5.45 8.07C6.93 11.61 9.44 14.11 13.02 15.56L13.96 14.19C14.26 13.74 14.77 13.47 15.27 13.59C16.05 13.77 16.83 13.98 17.62 13.98C18 13.98 18.38 13.93 18.76 13.91C18.83 13.91 18.9 13.91 18.97 13.91C19.56 13.91 20.04 14.4 20.04 15V18C20.04 18.6 19.57 19.07 18.97 19.07H17.97" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`;
                break;
            case 'email':
                iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M22 6L12 13L2 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>`;
                break;
        }
        
        contactElement.innerHTML = `
            ${iconSvg}
            <span>${contact.text}</span>
        `;
        contactContainer.appendChild(contactElement);
    });

    // Gallery
    const galleryContainer = document.getElementById('gallery-container');
    data.projects.forEach(project => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${project.image}" alt="${project.name}" onerror="this.src='images/space.png'">
        `;
        galleryContainer.appendChild(galleryItem);
    });
}

// Function to show error message
function showError(message) {
    const container = document.querySelector('.container');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="card">
            <h2>Lỗi</h2>
            <p>${message}</p>
        </div>
    `;
    container.appendChild(errorDiv);
}