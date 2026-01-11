console.log("Unique Construction site loaded.");

// Hero CTA Button
document.querySelector('.cta-button').addEventListener('click', (e) => {
    e.preventDefault();
    console.log("View Projects Clicked");
    document.querySelector('.projects').scrollIntoView({ behavior: 'smooth' });
});

// Calculator Functionality
const calculateBtn = document.getElementById('calculateBtn');

if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
        const area = document.getElementById('areaInput').value;
        const quality = document.getElementById('qualitySlider').value;
        const projectType = document.querySelector('input[name="projectType"]:checked').value;

        if (!area || area <= 0) {
            alert("Please enter a valid total area.");
            return;
        }

        let baseRate = 1200; // Base rate per sq ft

        // Quality Multiplier
        let qualityMultiplier = 1;
        if (quality == 2) qualityMultiplier = 1.5; // Premium
        if (quality == 3) qualityMultiplier = 2.2; // Luxury

        // Type Multiplier
        let typeMultiplier = 1;
        if (projectType === 'commercial') typeMultiplier = 1.3;

        // Calculate Cost
        let estimatedCost = area * baseRate * qualityMultiplier * typeMultiplier;

        // Add extras (rough estimate)
        const checkboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked');
        estimatedCost += checkboxes.length * 50000; // Add 50k per extra feature

        // Furnishing
        const furnishing = document.querySelector('.switch input').checked;
        if (furnishing) {
            estimatedCost *= 1.25; // Add 25% for furnishing
        }

        // Format Currency
        const formatter = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        });

        alert(`Estimated Construction Cost: ${formatter.format(estimatedCost)}\n\nNote: This is an approximate estimate. Please contact us for a detailed quote.`);
    });
}

// Contact Form Submission - UPDATED VERSION
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const phone = document.getElementById('contactPhone').value || 'Not provided';
        const projectType = document.getElementById('contactProjectType').value || 'Not specified';
        const message = document.getElementById('contactMessage').value;

        // Validate form
        if (!name || !email || !message) {
            alert("Please fill in all required fields.");
            return;
        }

        // 1. Send to WhatsApp
        sendToWhatsApp(name, email, phone, projectType, message);

        // 2. Send to Email via Formspree
        sendToFormspree(name, email, phone, projectType, message);

        // 3. Show thank you modal
        showThankYouModal();

        // 4. Reset form
        contactForm.reset();
    });
}

// Send form data to WhatsApp
function sendToWhatsApp(name, email, phone, projectType, message) {
    const whatsappNumber = '9884561250'; // Your WhatsApp number
    const text = `*New Contact Form Submission - Unique Construction*\n\n` +
        `*Name:* ${name}\n` +
        `*Email:* ${email}\n` +
        `*Phone:* ${phone}\n` +
        `*Project Type:* ${projectType}\n` +
        `*Message:* ${message}\n\n` +
        `_Sent from Unique Construction Website_`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
}

// Send form data to Email using Formspree
async function sendToFormspree(name, email, phone, projectType, message) {
    // Replace with your Formspree form ID
    const formspreeFormId = 'mwkgarqw'; // Your Formspree form ID

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('projectType', projectType);
    formData.append('message', message);
    formData.append('_replyto', email); // Set reply-to address

    try {
        // Using Formspree endpoint
        const response = await fetch(`https://formspree.io/f/${formspreeFormId}`, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            console.log('Email sent successfully via Formspree');
        } else {
            console.log('Formspree submission failed');
            // Fallback to mailto if Formspree fails
            sendViaMailto(name, email, phone, projectType, message);
        }
    } catch (error) {
        console.error('Error sending email:', error);
        // Fallback to mailto
        sendViaMailto(name, email, phone, projectType, message);
    }
}

// Fallback email method using mailto
function sendViaMailto(name, email, phone, projectType, message) {
    const emailSubject = encodeURIComponent(`New Inquiry: ${projectType} Project - ${name}`);
    const emailBody = encodeURIComponent(
        `NEW CONTACT FORM SUBMISSION\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Project Type: ${projectType}\n\n` +
        `Message:\n${message}\n\n` +
        `Sent from Unique Construction Website`
    );
    const mailtoLink = `mailto:info@uniqueconstruction.com?subject=${emailSubject}&body=${emailBody}`;

    window.open(mailtoLink, '_blank');
}

// Show thank you modal
function showThankYouModal() {
    // Create modal if it doesn't exist
    let modal = document.getElementById('thankYouModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'thankYouModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content thank-you-modal">
                <span class="close-modal">&times;</span>
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2>Thank You!</h2>
                <p>Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                <p class="confirmation-text">Check your email for a confirmation message.</p>
                <button class="modal-close-btn">Close</button>
            </div>
        `;
        document.body.appendChild(modal);

        // Add event listeners for closing modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.querySelector('.modal-close-btn').addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Close when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    modal.style.display = 'flex';

    // Auto-close after 8 seconds
    setTimeout(() => {
        if (modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    }, 8000);
}

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        // Toggle icon if needed (e.g., bars to times)
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Initialize Data and Render
document.addEventListener('DOMContentLoaded', () => {
    // Check if siteData is available (loaded from data.js)
    if (typeof siteData !== 'undefined') {
        console.log('Data loaded from JS file successfully:', siteData);
        renderStats(siteData.stats);
        renderAbout(siteData.about);
        renderValues(siteData.core_values);
        renderProjects(siteData.projects);
        renderMaterials(siteData.materials);

        // Re-initialize accordion listener after dynamic content is added
        initAccordion();
    } else {
        console.error('Error: siteData is not defined. data.js might be missing.');
        // Display error message
        const msg = '<p style="color: red; text-align: center; padding: 20px;">Error loading content. Please ensure <b>data.js</b> is in the same folder.</p>';
        const containers = [
            document.querySelector('.stats-container'),
            document.querySelector('.about-content'),
            document.querySelector('.values-grid'),
            document.querySelector('.projects-grid'),
            document.querySelector('.materials-left')
        ];
        containers.forEach(c => {
            if (c) c.innerHTML = msg;
        });
    }

    // Setup Modal Events
    const modal = document.getElementById('galleryModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeGallery();
        });

        document.querySelector('.close-modal').addEventListener('click', closeGallery);
        document.querySelector('.next-btn').addEventListener('click', nextImage);
        document.querySelector('.prev-btn').addEventListener('click', prevImage);
    }
});

function renderStats(stats) {
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer || !stats) return;

    statsContainer.innerHTML = stats.map(stat => `
        <div class="stat-card">
            <div class="icon-circle"><i class="${stat.icon}"></i></div>
            <h3>${stat.value}</h3>
            <p>${stat.label}</p>
        </div>
    `).join('');
}

function renderAbout(about) {
    const aboutContainer = document.querySelector('.about-content');
    if (!aboutContainer || !about) return;

    // Process paragraphs
    const paragraphsHtml = about.paragraphs.map(text => `<p>${text}</p>`).join('');

    aboutContainer.innerHTML = `
        <div class="about-text">
            <h3>${about.heading}</h3>
            ${paragraphsHtml}
        </div>
        <div class="about-image">
            <img src="${about.image}" alt="${about.image_alt}">
        </div>
    `;
}

function renderValues(values) {
    const valuesGrid = document.querySelector('.values-grid');
    if (!valuesGrid || !values) return;

    valuesGrid.innerHTML = values.map(item => `
        <div class="value-card">
            <div class="icon-circle"><i class="${item.icon}"></i></div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>
    `).join('');
}

function renderMaterials(materials) {
    const materialsLeft = document.querySelector('.materials-left');
    if (!materialsLeft || !materials) return;

    // Accordion
    const accordionItems = materials.accordion.map(item => `
        <div class="accordion-item">
            <button class="accordion-header">
                <span>${item.title}</span>
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="accordion-content">
                <ul class="brand-list">
                    ${item.items.map(li => `<li>${li}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');

    // QA Text
    const qaHtml = materials.qa_text.map(text => `<p class="qa-text">${text}</p>`).join('');

    // Sourcing Policy
    const policyItems = materials.sourcing_policy.map(text => `<li><i class="fas fa-check"></i> ${text}</li>`).join('');

    materialsLeft.innerHTML = `
        <h3 class="subsection-title">Materials We Use</h3>
        <div class="accordion">
            ${accordionItems}
        </div>
        
        <h3 class="subsection-title" style="margin-top: 40px;">Quality Assurance</h3>
        ${qaHtml}

        <div class="sourcing-policy">
            <h4>Material Sourcing Policy</h4>
            <ul>
                ${policyItems}
            </ul>
        </div>
    `;
}

// Accordion Functionality Wrapper
function initAccordion() {
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(acc => {
        acc.addEventListener('click', function () {
            // Close other accordions
            const currentActive = document.querySelector('.accordion-header.active');
            if (currentActive && currentActive !== this) {
                currentActive.classList.remove('active');
                currentActive.nextElementSibling.style.maxHeight = null;
            }

            // Toggle current
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
}

// Global variable to store projects for modal access
let allProjects = [];

function renderProjects(projects) {
    allProjects = projects; // Store for modal
    const projectsContainer = document.querySelector('.projects-grid') || document.querySelector('.projects-carousel');
    if (!projectsContainer) return;

    if (projects.length > 3) {
        // Carousel Mode
        projectsContainer.className = 'projects-carousel';

        // Duplicate list for infinite scroll effect
        const carouselProjects = [...projects, ...projects];

        const projectsHtml = carouselProjects.map(project => `
            <div class="project-card" onclick="openGallery(${project.id})">
                <div class="project-image">
                    <img src="${project.folder}/${project.images[0]}" alt="${project.title}">
                    <span class="project-tag">${project.category}</span>
                    <div class="gallery-overlay"><i class="fas fa-images"></i> View Gallery</div>
                </div>
                <div class="project-details">
                    <h3>${project.title}</h3>
                    <p class="description">${project.description}</p>
                    <div class="project-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${project.location}</span>
                        <span><i class="far fa-calendar-alt"></i> Completed ${project.year}</span>
                    </div>
                </div>
            </div>
        `).join('');

        projectsContainer.innerHTML = projectsHtml;

        // Auto-scroll implementation
        initCarouselScroll(projectsContainer);

    } else {
        // Grid Mode
        projectsContainer.className = 'projects-grid';

        const projectsHtml = projects.map(project => `
            <div class="project-card" onclick="openGallery(${project.id})">
                <div class="project-image">
                    <img src="${project.folder}/${project.images[0]}" alt="${project.title}">
                    <span class="project-tag">${project.category}</span>
                    <div class="gallery-overlay"><i class="fas fa-images"></i> View Gallery</div>
                </div>
                <div class="project-details">
                    <h3>${project.title}</h3>
                    <p class="description">${project.description}</p>
                    <div class="project-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${project.location}</span>
                        <span><i class="far fa-calendar-alt"></i> Completed ${project.year}</span>
                    </div>
                </div>
            </div>
        `).join('');

        projectsContainer.innerHTML = projectsHtml;
    }
}

function initCarouselScroll(container) {
    if (container.dataset.scrollInterval) {
        clearInterval(parseInt(container.dataset.scrollInterval));
    }

    let isPaused = false;
    const speed = 1; // Scrolling speed

    const interval = setInterval(() => {
        if (!isPaused) {
            if (container.scrollLeft >= (container.scrollWidth / 2)) {
                container.scrollLeft = 0; // Reset smoothly
            } else {
                container.scrollLeft += speed;
            }
        }
    }, 20); // 50fps

    container.dataset.scrollInterval = interval;

    // Pause on hover
    container.addEventListener('mouseenter', () => isPaused = true);
    container.addEventListener('mouseleave', () => isPaused = false);

    // Touch support for manual scrolling (pause while touching)
    container.addEventListener('touchstart', () => isPaused = true);
    container.addEventListener('touchend', () => isPaused = false);
}

// Modal Logic
let currentProjectImages = [];
let currentImageIndex = 0;

function openGallery(projectId) {
    const project = allProjects.find(p => p.id === projectId);
    if (!project) return;

    currentProjectImages = project.images.map(img => `${project.folder}/${img}`);
    currentImageIndex = 0;

    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('galleryImage');

    modal.style.display = "flex";
    updateGalleryImage();

    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    document.getElementById('galleryModal').style.display = "none";
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function updateGalleryImage() {
    const modalImg = document.getElementById('galleryImage');
    modalImg.src = currentProjectImages[currentImageIndex];
}

function nextImage(e) {
    if (e) e.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % currentProjectImages.length;
    updateGalleryImage();
}

function prevImage(e) {
    if (e) e.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
    updateGalleryImage();
}

// Add CSS for thank you modal
const style = document.createElement('style');
style.textContent = `
    #thankYouModal.modal {
        display: none;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        animation: fadeIn 0.3s ease;
        align-items: center;
        justify-content: center;
    }

    .thank-you-modal {
        background-color: white;
        margin: 10% auto;
        padding: 40px 30px;
        border-radius: 15px;
        width: 90%;
        max-width: 500px;
        text-align: center;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        position: relative;
        animation: slideUp 0.4s ease;
    }

    .success-icon {
        color: #4CAF50;
        font-size: 4rem;
        margin-bottom: 20px;
        animation: bounce 1s ease;
    }

    .thank-you-modal h2 {
        color: #2c3e50;
        margin-bottom: 15px;
        font-size: 2rem;
    }

    .thank-you-modal p {
        color: #666;
        margin-bottom: 10px;
        line-height: 1.6;
    }

    .confirmation-text {
        color: #4CAF50 !important;
        font-weight: 500;
        margin-top: 20px;
    }

    .modal-close-btn {
        background-color: #3498db;
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 8px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        margin-top: 25px;
        transition: all 0.3s ease;
    }

    .modal-close-btn:hover {
        background-color: #2980b9;
        transform: translateY(-2px);
    }

    .close-modal {
        position: absolute;
        top: 15px;
        right: 20px;
        color: #aaa;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .close-modal:hover {
        color: #333;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-20px);
        }
        60% {
            transform: translateY(-10px);
        }
    }

    @media (max-width: 768px) {
        .thank-you-modal {
            margin: 20% auto;
            width: 95%;
            padding: 30px 20px;
        }
        
        .success-icon {
            font-size: 3rem;
        }
        
        .thank-you-modal h2 {
            font-size: 1.5rem;
        }
    }
`;
document.head.appendChild(style);