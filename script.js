// Update page content with configuration parameters
function updatePageContent() {
    // Update page title
    if (CONFIG.site && CONFIG.site.title) {
        document.title = CONFIG.site.title;
    }
    
    // Update profile name
    const profileName = document.getElementById('profile-name');
    if (profileName && CONFIG.personalInfo) {
        profileName.textContent = CONFIG.personalInfo.name;
    }
    
    // Update profile image
    const profileImage = document.getElementById('profile-image');
    if (profileImage && CONFIG.personalInfo) {
        profileImage.src = CONFIG.personalInfo.profileImage;
        profileImage.alt = `${CONFIG.personalInfo.name} - Profile Picture`;
    }
    
    // Update hero section
    const heroTitle = document.getElementById('hero-title');
    const heroImage = document.getElementById('hero-image');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroDescription = document.getElementById('hero-description');
    
    if (heroTitle && CONFIG.content) {
        heroTitle.textContent = CONFIG.content.heroTitle;
    }
    
    if (heroImage && CONFIG.content && CONFIG.content.heroImage) {
        heroImage.src = CONFIG.content.heroImage;
        heroImage.alt = "Hero Image";
    }
    
    if (heroSubtitle && CONFIG.content) {
        heroSubtitle.textContent = CONFIG.content.heroSubtitle;
    }
    
    if (heroDescription && CONFIG.content && CONFIG.content.heroDescription) {
        heroDescription.textContent = CONFIG.content.heroDescription;
    }
    
    // Populate projects table
    populateProjectsTable();
    
    console.log('Page content updated with configuration:', CONFIG.personalInfo.name);
}

// Populate projects table with data from config
function populateProjectsTable() {
    const tableBody = document.getElementById('projects-table-body');
    
    if (!tableBody || !CONFIG.projects) {
        console.warn('Projects table body or projects data not found');
        return;
    }
    
    // Clear existing content
    tableBody.innerHTML = '';
    
    // Create table rows for each project
    CONFIG.projects.forEach((project, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="project-name">${project.name}</div>
                <div class="company-name">${project.company}</div>
            </td>
            <td>
                <img src="${project.logo}" alt="${project.company} Logo" class="project-logo">
            </td>
            <td>
                <span class="project-year">${project.year}</span>
            </td>
            <td>
                <div class="project-description">${project.description}</div>
            </td>
        `;
        
        // Add a small delay for smooth loading animation
        setTimeout(() => {
            row.style.opacity = '0';
            tableBody.appendChild(row);
            row.style.transition = 'opacity 0.5s ease';
            row.style.opacity = '1';
        }, index * 100);
    });
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load configuration and update page content
    updatePageContent();
    
    // Get navigation buttons
    const aboutBtn = document.getElementById('about-btn');
    const projectsBtn = document.getElementById('projects-btn');
    const contactBtn = document.getElementById('contact-btn');
    
    // Add click event listeners to navigation buttons
    aboutBtn.addEventListener('click', function() {
        console.log('About button clicked - scrolling to hero section');
        
        // Remove active class from all buttons
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        
        // Add active class to About button
        aboutBtn.classList.add('active');
        
        // Smooth scroll to hero section
        smoothScroll('#hero');
    });
    
    projectsBtn.addEventListener('click', function() {
        console.log('Projects button clicked - scrolling to projects section');
        
        // Remove active class from all buttons
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        
        // Add active class to Projects button
        projectsBtn.classList.add('active');
        
        // Smooth scroll to projects section
        smoothScroll('#projects');
    });
    
    contactBtn.addEventListener('click', function() {
        console.log('Contact button clicked - navigating to contact page');
        
        // Remove active class from all buttons
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        
        // Navigate to contact page
        window.location.href = 'contact.html';
    });
    
    // Add smooth scrolling effect for navigation
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 100; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        } else {
            console.warn('Target element not found:', target);
        }
    }
    
    // Add hover effect to profile image and handle profile link clicks
    const profileImage = document.querySelector('.profile-image');
    const profileLink = document.querySelector('.profile-link');
    
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Handle profile link clicks for smooth scrolling
    if (profileLink) {
        profileLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Profile image clicked - scrolling to about section');
            smoothScroll('#hero');
            
            // Add active state to About button
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            const aboutBtn = document.getElementById('about-btn');
            if (aboutBtn) {
                aboutBtn.classList.add('active');
            }
        });
    }
});
