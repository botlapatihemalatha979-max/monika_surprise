function enterCelebration() {
    document.getElementById("openingScreen").classList.remove("active");
    document.getElementById("celebrationScreen").classList.add("active");
    startEffects();
}

// Countdown (Change date if needed)
let birthdayDate = new Date("2026-02-14").getTime();

setInterval(() => {
    let now = new Date().getTime();
    let distance = birthdayDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("timer").innerHTML =
    "Countdown to Double Celebration 💖🎂 : " + days + " days";
}, 1000);

// Slideshow
let images = ["images/photo1.jpg","images/photo2.jpg","images/photo3.jpg"];
let i = 0;

setInterval(() => {
    i = (i + 1) % images.length;
    document.getElementById("slide").src = images[i];
}, 3000);

// Typing Effect
let text = "Monika 💖 Today is the celebration of Love and the celebration of You. May your life shine brighter than fireworks and feel warmer than love itself. Double happiness forever ✨";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}
setTimeout(typeEffect, 2000);

// Music
function playMusic() {
    document.getElementById("music").play();
}

// Love Letter
function showLetter() {
    document.getElementById("letterPopup").style.display = "flex";
}

function closeLetter() {
    document.getElementById("letterPopup").style.display = "none";
}

// Confetti / Fireworks Effect
function startEffects() {
    const canvas = document.getElementById("effectsCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 250; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 4 + 2,
            speedY: Math.random() * 3 + 1
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";

        particles.forEach(p => {
            ctx.fillRect(p.x, p.y, p.size, p.size);
            p.y += p.speedY;

            if (p.y > canvas.height) {
                p.y = 0;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();
}
