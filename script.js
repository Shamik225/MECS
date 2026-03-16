// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. Starfield Animation - Black & Blue Cosmic Theme
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let stars = [];
const starCount = 200;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2;
        this.speed = Math.random() * 0.3 + 0.05;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.fadeDir = Math.random() > 0.5 ? 0.008 : -0.008;

        // Blue color variations for stars
        const blueTones = [
            { r: 200, g: 230, b: 255 }, // Light blue
            { r: 150, g: 200, b: 255 }, // Medium blue
            { r: 100, g: 180, b: 255 }, // Deep blue
            { r: 200, g: 240, b: 255 }, // Cyan tint
            { r: 255, g: 255, b: 255 }  // Pure white (brightest)
        ];
        this.color = blueTones[Math.floor(Math.random() * blueTones.length)];

        // Twinkle speed
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
        // Slow upward drift
        this.y -= this.speed;

        // Twinkle effect
        this.opacity += this.fadeDir;
        if (this.opacity > 0.9 || this.opacity < 0.2) {
            this.fadeDir = -this.fadeDir;
        }

        // Reset when off screen
        if (this.y < 0) {
            this.y = height;
            this.x = Math.random() * width;
        }
    }

    draw() {
        // Create gradient for glowing effect
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 2
        );

        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
        gradient.addColorStop(0.4, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Nebula clouds for background depth
const nebulae = [];
const nebulaCount = 3;

class Nebula {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 300 + 200;
        this.color = {
            r: 0,
            g: Math.random() * 50 + 50,
            b: Math.random() * 100 + 100
        };
        this.opacity = Math.random() * 0.03 + 0.01;
        this.drift = {
            x: (Math.random() - 0.5) * 0.2,
            y: (Math.random() - 0.5) * 0.2
        };
    }

    update() {
        this.x += this.drift.x;
        this.y += this.drift.y;

        // Wrap around screen
        if (this.x < -this.radius) this.x = width + this.radius;
        if (this.x > width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = height + this.radius;
        if (this.y > height + this.radius) this.y = -this.radius;
    }

    draw() {
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.radius
        );
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }

    nebulae.length = 0;
    for (let i = 0; i < nebulaCount; i++) {
        nebulae.push(new Nebula());
    }
}

function animateStars() {
    // Clear with semi-transparent black for trail effect
    ctx.fillStyle = 'rgba(0, 5, 16, 0.3)';
    ctx.fillRect(0, 0, width, height);

    // Draw nebulae first (background layer)
    nebulae.forEach(nebula => {
        nebula.update();
        nebula.draw();
    });

    // Draw stars
    stars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animateStars);
}

window.addEventListener('resize', () => {
    resize();
    initStars();
});

resize();
initStars();
animateStars();


// 2. GSAP Entrance Animations for Hero
document.addEventListener("DOMContentLoaded", () => {
    const tl = gsap.timeline();

    tl.from(".reveal-text", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
    })
        .from(".mega-text", {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out"
        }, "-=0.8");

    // Scroll Reveal Animations for Trust Cards
    gsap.utils.toArray('.scroll-reveal').forEach((element) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });
});


// 3. Interactive Parallax on Mouse Move
const bgLayer = document.getElementById('bg-layer');
const megaText = document.querySelector('.mega-text');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 8;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;

    gsap.to(bgLayer, {
        x: -x,
        y: -y,
        duration: 1,
        ease: "power1.out"
    });

    gsap.to(megaText, {
        x: x * 0.5,
        y: y * 0.5,
        duration: 1,
        ease: "power1.out"
    });
});

// Loading Screen Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    // Small delay to ensure smooth transition
    setTimeout(() => {
        loader.classList.add('opacity-0', 'pointer-events-none');
        // Remove from DOM after fade out
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 800); // Show loader for at least 800ms
});