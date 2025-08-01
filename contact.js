// Contact page JavaScript functionality

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load configuration and update page content
    updateContactPageContent();
    
    // Setup form handling
    setupContactForm();
});

// Update contact page content with configuration parameters
function updateContactPageContent() {
    // Update page title
    if (CONFIG.site && CONFIG.site.title) {
        document.title = `Contact - ${CONFIG.personalInfo.name}`;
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
    
    // Update contact email
    const contactEmail = document.getElementById('contact-email');
    if (contactEmail && CONFIG.personalInfo) {
        contactEmail.textContent = CONFIG.personalInfo.email;
    }
    
    // Update social links
    const linkedinLink = document.getElementById('contact-linkedin');
    const githubLink = document.getElementById('contact-github');
    
    if (linkedinLink && CONFIG.social) {
        linkedinLink.href = CONFIG.social.linkedin;
    }
    
    if (githubLink && CONFIG.social) {
        githubLink.href = CONFIG.social.github;
    }
    
    console.log('Contact page content updated with configuration:', CONFIG.personalInfo.name);
}

// Setup contact form handling
function setupContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (name && email && subject && message) {
                // In a real application, you would send this data to a server
                alert(`Thank you ${name}! Your message has been received. I'll get back to you soon at ${email}.`);
                
                // Reset form
                form.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
}

// Navigation functions
function goToAbout() {
    window.location.href = 'index.html#hero';
}

function goToProjects() {
    window.location.href = 'index.html#projects';
}

// Add hover effect to profile image and handle profile link clicks
document.addEventListener('DOMContentLoaded', function() {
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
    
    // Handle profile link clicks to navigate to about page
    if (profileLink) {
        profileLink.addEventListener('click', function(e) {
            console.log('Profile image clicked - navigating to about section');
            // Let the default href behavior handle navigation to index.html#hero
        });
    }
});
