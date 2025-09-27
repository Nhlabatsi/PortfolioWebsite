// Navigation scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Scroll animation
function checkVisibility() {
    const elements = document.querySelectorAll('.intro-section, .hero-text h1, .hero-text p, .cta-button, .hero-image, .section-title, .project-card, .qualification-card, .about-image, .about-text, .contact h2, .contact p, .contact-method, .contact-button, .video-text h2, .video-text p, .video-container, .skill, .certificates-title, .certificate-card');
    
    elements.forEach((element, index) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            if (element.classList.contains('skill')) {
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 100);
            } else {
                element.classList.add('visible');
            }
        }
    });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

// Enhanced parallax effect
window.addEventListener('scroll', function() {
    const scrollPosition = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    parallaxElements.forEach(element => {
        if (element.classList.contains('hero-bg')) {
            element.style.transform = `translateY(${scrollPosition * 0.3}px) scale(${1 + scrollPosition * 0.0005})`;
        } else {
            element.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
});

// Video placeholder click handler
const videoPlaceholder = document.getElementById('videoPlaceholder');
const mainVideo = document.getElementById('mainVideo');

if (videoPlaceholder && mainVideo) {
    videoPlaceholder.addEventListener('click', function() {
        // Hide placeholder and show video
        videoPlaceholder.style.display = 'none';
        mainVideo.style.display = 'block';
        
        // Try to play the video
        mainVideo.play().catch(function(error) {
            console.log('Video play failed:', error);
            // Show error message if video fails to load
            videoPlaceholder.innerHTML = `
                <div class="play-button" style="background: #dc2626;">❌</div>
                <div class="video-title">Video Not Found</div>
                <div class="video-description">Please check if the video file exists in the assets/videos folder</div>
            `;
            videoPlaceholder.style.display = 'flex';
            mainVideo.style.display = 'none';
        });
    });

    // Handle video loading errors
    mainVideo.addEventListener('error', function(e) {
        console.log('Video loading error:', e);
        videoPlaceholder.innerHTML = `
            <div class="play-button" style="background: #dc2626;">❌</div>
            <div class="video-title">Video File Error</div>
            <div class="video-description">Could not load video file. Please ensure the file exists and is a valid video format.</div>
        `;
        videoPlaceholder.style.display = 'flex';
        mainVideo.style.display = 'none';
    });

    // Handle successful video load
    mainVideo.addEventListener('loadeddata', function() {
        console.log('Video loaded successfully');
    });
}

// Image fallback handler
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'assets/images/placeholder.jpg';
        };
    });
});