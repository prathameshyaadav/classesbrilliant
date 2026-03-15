// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    body.classList.toggle('dark-mode');
    
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
}

// Particle System
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 1.5; 
        this.size = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5;
    }

    update() {
        this.y -= this.speedY; 
        this.x += this.speedX;

        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
        }
    }

    draw() {
        const color = body.classList.contains('light-mode') ? '99, 102, 241' : '255, 255, 255';
        ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// Modal Logic
const loginModal = document.getElementById('loginModal');
const loginBtn = document.getElementById('loginBtn');
const closeModal = document.querySelector('.close-modal');

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('active');
    body.style.overflow = 'hidden';
});

closeModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
    body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
        body.style.overflow = 'auto';
    }
});

// Forms
document.getElementById('enquiryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = 'Sending Application...';
    setTimeout(() => {
        alert('Thank you for your enquiry! Brilliant Science Academy will contact you shortly.');
        btn.innerText = 'Send Enquiry';
        e.target.reset();
    }, 1500);
});

document.getElementById('studentLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = 'Verifying...';
    
    setTimeout(() => {
        alert('Academic Portal is currently syncing new data. Please try again later.');
        btn.innerText = 'Login';
    }, 1200);
});
