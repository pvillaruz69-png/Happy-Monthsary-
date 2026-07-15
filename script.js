// Smooth State Navigation variables
let currentSectionIndex = 0;
const sections = document.querySelectorAll('.story-section');
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let audioStarted = false;

// Initialize Stars Background
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

let stars = [];
const STAR_COUNT = 150;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
}

function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5,
            opacity: Math.random(),
            fadeSpeed: 0.005 + Math.random() * 0.01,
            fadeDirection: Math.random() > 0.5 ? 1 : -1
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        // Twinkling logic
        star.opacity += star.fadeSpeed * star.fadeDirection;
        if (star.opacity >= 1) {
            star.opacity = 1;
            star.fadeDirection = -1;
        } else if (star.opacity <= 0) {
            star.opacity = 0;
            star.fadeDirection = 1;
            // Reposition stars occasionally to feel infinitely flowing
            star.x = Math.random() * canvas.width;
            star.y = Math.random() * canvas.height;
        }
        
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    requestAnimationFrame(drawStars);
}

// Window Event Listeners
window.addEventListener('resize', resizeCanvas);
window.addEventListener('DOMContentLoaded', () => {
    resizeCanvas();
    drawStars();
});

// Section Navigation Handling
function updateSections() {
    sections.forEach((section, idx) => {
        if (idx === currentSectionIndex) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
}

function nextSection() {
    // Start background music automatically on user interaction/first click
    if (!audioStarted) {
        bgMusic.play().catch(error => {
            console.log("Audio play postponed until deeper interactions:", error);
        });
        audioStarted = true;
        musicToggle.innerHTML = "🔊";
    }

    if (currentSectionIndex < sections.length - 1) {
        currentSectionIndex++;
        updateSections();
    }
}

function prevSection() {
    if (currentSectionIndex > 0) {
        currentSectionIndex--;
        updateSections();
    }
}

function restartStory() {
    currentSectionIndex = 0;
    updateSections();
}

// Interactive Ambient Music Button
musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.innerHTML = "🔊";
        audioStarted = true;
    } else {
        bgMusic.pause();
        musicToggle.innerHTML = "🔇";
    }
});

// Keyboard Accessibility Support (Arrow Keys)
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
        // Only trigger space next if we aren't scrolling a div
        if(e.key === " " && currentSectionIndex === 9) return; 
        nextSection();
    } else if (e.key === "ArrowLeft") {
        prevSection();
    }
});