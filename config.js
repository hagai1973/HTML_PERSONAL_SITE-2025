// Configuration parameters for the personal website
const CONFIG = {
    personalInfo: {
        name: "Hagai Tregerman",
        title: "Software Automation Developer",
        email: "hagai.tregerman@gmail.com",
        profileImage: "img/working1.jpg"
    },
    site: {
        title: "Hagai Tregerman - Portfolio",
        description: "Personal portfolio website of Hagai Tregerman",
        favicon: "favicon.svg"
    },
    navigation: {
        buttons: [
            {
                id: "about-btn",
                text: "About",
                target: "#hero"
            },
            {
                id: "projects-btn", 
                text: "Projects",
                target: "#projects"
            },
            {
                id: "contact-btn",
                text: "Contact", 
                target: "#contact"
            }
        ]
    },
    content: {
        heroTitle: "Welcome to My Personal Page",
        heroImage: "img/vicky.jpg",
        heroSubtitle: "Software Automation Developer & Problem Solver",
        heroDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
    },
    projects: [
        {
            name: "E-Commerce Automation Platform",
            company: "TechCorp Solutions",
            logo: "img/projects/p1.jpg",
            year: "2024",
            description: "Developed a comprehensive automation platform for e-commerce operations, reducing manual processing time by 75% and increasing order accuracy."
        },
        {
            name: "Cloud Migration System",
            company: "DataFlow Inc",
            logo: "img/projects/p2.jpg",
            year: "2023",
            description: "Led the migration of legacy systems to cloud infrastructure, implementing automated deployment pipelines and monitoring solutions."
        },
        {
            name: "Quality Assurance Framework",
            company: "SoftTest Labs",
            logo: "img/projects/p3.jpg",
            year: "2023",
            description: "Built an automated testing framework that increased test coverage by 60% and reduced regression testing time from days to hours."
        },
        {
            name: "DevOps Pipeline Optimization",
            company: "CodeStream Technologies",
            logo: "img/projects/p4.jpg",
            year: "2022",
            description: "Optimized CI/CD pipelines and implemented infrastructure as code, resulting in 90% faster deployment cycles and improved system reliability."
        }
    ],
    social: {
        github: "https://github.com/hagai-tregerman",
        linkedin: "https://linkedin.com/in/hagai-tregerman",
        twitter: "https://twitter.com/hagai-tregerman"
    },
    contact: {
        contactImage: "img/contact.jpg",
        phone: "+1 (555) 123-4567",
        location: "Your City, Country",
        availability: "Available for freelance projects"
    }
};

// Export config for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
