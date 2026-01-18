// Custom Cursor Code
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.project-card, .timeline-item, .about-text, .skills-wrapper');
hiddenElements.forEach(el => observer.observe(el));

// Add fade-in styles dynamically
const style = document.createElement('style');
style.textContent = `
    .project-card, .timeline-item, .about-text, .skills-wrapper {
        opacity: 0;
        transform: translateY(30px);
        transition: all 1s ease;
    }
    .show {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Typing Text Effect Logic (Simple version for title)
const text = "IT & Operations Associate";
// No complex logic needed as CSS handles static content, but could extend here.
