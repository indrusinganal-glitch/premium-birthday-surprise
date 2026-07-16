function startSurprise() {
    const intro = document.getElementById("intro");
    const mainPage = document.getElementById("mainPage");
    const music = document.getElementById("birthdayMusic");

    intro.style.display = "none";
    mainPage.style.display = "block";
    typeMessage();

    // Start celebration effects
    launchConfetti();
    launchFireworks();

    // Play music
    if (music) {
        music.play().catch(function () {
            console.log("Music could not start automatically.");
        });
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================
// LETTER
// ==========================

function showLetter() {
    const modal = document.getElementById("letterModal");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLetter() {
    const modal = document.getElementById("letterModal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

// ==========================
// IMAGE LIGHTBOX
// ==========================

function openImage(source) {
    const lightbox = document.getElementById("imageLightbox");
    const image = document.getElementById("lightboxImage");

    image.src = source;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeImage() {
    const lightbox = document.getElementById("imageLightbox");
    const image = document.getElementById("lightboxImage");

    lightbox.classList.remove("active");
    image.removeAttribute("src");
    document.body.style.overflow = "";
}

// ==========================
// MUSIC
// ==========================

function toggleMusic() {
    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicButton");

    if (!music) return;

    if (music.paused) {
        music.play();
        button.innerHTML = "🎵";
    } else {
        music.pause();
        button.innerHTML = "🔇";
    }
}

// ==========================
// CONFETTI
// ==========================

function launchConfetti() {

    const container = document.getElementById("confettiContainer");

    if (!container) return;

    const colors = [
        "#ff4f81",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#ffffff",
        "#c77dff"
    ];

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 7000);
    }

}

// ==========================
// FIREWORKS
// ==========================

function launchFireworks() {

    const canvas = document.getElementById("fireworksCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    function createFirework(x, y) {

        for (let i = 0; i < 80; i++) {

            const angle = (Math.PI * 2 * i) / 80;

            const speed = Math.random() * 5 + 2;

            particles.push({

                x: x,
                y: y,

                dx: Math.cos(angle) * speed,

                dy: Math.sin(angle) * speed,

                size: Math.random() * 3 + 2,

                life: 100,

                hue: Math.random() * 360

            });

        }

    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {

            const p = particles[i];

            p.x += p.dx;

            p.y += p.dy;

            p.dy += 0.03;

            p.life--;

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `hsla(${p.hue},100%,60%,${p.life / 100})`;

            ctx.fill();

            if (p.life <= 0) {

                particles.splice(i, 1);

            }

        }

        if (particles.length > 0) {

            requestAnimationFrame(animate);

        } else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }

    createFirework(canvas.width * 0.2, canvas.height * 0.35);
    createFirework(canvas.width * 0.5, canvas.height * 0.25);
    createFirework(canvas.width * 0.8, canvas.height * 0.35);

    animate();

}

// ==========================
// EVENTS
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("letterModal");

    const modalContent =
        document.querySelector(".modal-content");

    if (modal && modalContent) {

        modal.addEventListener("click", closeLetter);

        modalContent.addEventListener("click", function (e) {
            e.stopPropagation();
        });

    }

    const lightbox =
        document.getElementById("imageLightbox");

    const image =
        document.getElementById("lightboxImage");

    if (lightbox && image) {

        lightbox.addEventListener("click", closeImage);

        image.addEventListener("click", function (e) {
            e.stopPropagation();
        });

    }

    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {

            closeLetter();

            closeImage();

        }

    });

});
const birthdayDate = new Date("2026-08-18T00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        return;
    }

    if (distance <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
// ===== COUNTDOWN =====

const birthdayDate = new Date("2026-12-25T00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysElement.textContent = days;
    hoursElement.textContent = hours;
    minutesElement.textContent = minutes;
    secondsElement.textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);
// ===========================
// Typing Animation
// ===========================

function typeMessage() {

    const hidden =
        document.getElementById("hiddenMessage");

    const output =
        document.getElementById("typingText");

    if (!hidden || !output) return;

    const text = hidden.value;

    let index = 0;

    output.innerHTML = "";

    function typing() {

        if (index < text.length) {

            output.innerHTML += text.charAt(index);

            index++;

            setTimeout(typing, 40);

        }

    }

    typing();

}