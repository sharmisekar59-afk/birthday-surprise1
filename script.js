
// Open the birthday page
function enterWebsite() {
    const music = document.getElementById("background-music");

    music.volume = 0.4;

    music.play()
        .then(() => alert("MUSIC STARTED!"))
        .catch(error => alert("ERROR: " + error.message));

    document.querySelector(".welcome-page").style.display = "none";
    document.getElementById("main-page").classList.remove("hidden");
    document.getElementById("gallery").classList.remove("hidden");

    startCountdown();
}

function startCountdown() {

    const birthday = new Date(2026, 11, 18, 0, 0, 0).getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const difference = birthday - now;

        if (difference <= 0) {
            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Our photo collection
const photos = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg",
    "images/photo5.jpeg",
    "images/photo6.jpeg"
    
];

// Starting photo
let currentPhoto = 0;

// Show the selected photo
function showPhoto() {
    document.getElementById("slideshow-image").src =
        photos[currentPhoto];
}

// Next photo
function nextPhoto() {
    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    showPhoto();
}

// Previous photo
function previousPhoto() {
    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    showPhoto();
}
function openReasons() {

    document.getElementById("main-page").classList.add("hidden");
    document.getElementById("gallery").classList.add("hidden");

    const reasonsPage = document.getElementById("reasons");

    reasonsPage.classList.remove("hidden");

    window.scrollTo(0, 0);

    const cards = document.querySelectorAll(".polaroid");

    cards.forEach((card, index) => {
        card.classList.remove("show");

        card.style.animationDelay = `${index * 0.15}s`;

        void card.offsetWidth;

        card.classList.add("show");
    });
} 
// Open Birthday Cake Page
function openCake() {
    document.getElementById("reasons").classList.add("hidden");
    document.getElementById("cake-page").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Blow the candles

function blowCandles() {
    const candles = document.querySelectorAll(".candle");

    candles.forEach(candle => {
        candle.textContent = "💨";
    });

    document.getElementById("birthday-message").classList.remove("hidden");

    // Create magical confetti
    const emojis = ["💗", "💜", "✨", "🎉", "💕", "⭐", "🎊"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("span");

        confetti.classList.add("confetti");
        confetti.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.body.appendChild(confetti);

        confetti.addEventListener("animationend", () => {
            confetti.remove();
        });
    }
}
function openTimeline() {
    document.getElementById("cake-page").classList.add("hidden");
    document.getElementById("timeline-page").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}// Open Final Birthday Page
function openFinalPage() {
    document.getElementById("timeline-page").classList.add("hidden");
    document.getElementById("final-page").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Virtual Hug
function virtualHug() {
    document.getElementById("hug-message").classList.remove("hidden");

    // Create floating hearts
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("span");

        heart.textContent = "💗";
        heart.classList.add("floating-heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }
}
function toggleMusic() {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-button");

    if (music.paused) {
        music.play().then(() => {
            button.textContent = "♫ Music: ON";
        });
    } else {
        music.pause();
        button.textContent = "♫ Music: OFF";
    }
}
function startBirthdayMusic() {
    const music = document.getElementById("background-music");

    music.volume = 0.5;

    music.play().then(() => {
        document.getElementById("music-intro").style.display = "none";
    }).catch(error => {
        alert("Music couldn't play. Please try again!");
        console.log(error);
    });
}
