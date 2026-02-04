/**
 * Valentine Website for Kunja 💕
 * Interactive JavaScript for proposal and location selection
 */

// DOM Elements
const proposalPage = document.getElementById('proposalPage');
const locationPage = document.getElementById('locationPage');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hintText = document.getElementById('hintText');
const heartsContainer = document.getElementById('heartsContainer');
const locationCards = document.querySelectorAll('.location-card');
const modal = document.getElementById('confirmModal');
const modalText = document.getElementById('modalText');
const sendWhatsAppBtn = document.getElementById('sendWhatsApp');
const closeModalBtn = document.getElementById('closeModal');
const bgMusic = document.getElementById('bgMusic');

// State
let dodgeCount = 0;
let selectedLocation = '';
let isTransitioning = false;

// Playful hints after dodges
const hints = [
    "Hehe, nice try! 😜",
    "The button is shy!",
    "Naaranga won't give up! 🍊",
    "Come on, you know the answer! 💕",
    "That button has trust issues 😂",
    "It's running away from rejection!",
    "Just click YES already, Kunja! ❤️",
    "The button knows what's best for you!",
    "Resistance is futile! 🍊💕",
    "Okay okay, I'll stop... NOT! 😜"
];

const floatingAssets = [
    { src: 'media/orange-cat-orange.gif', isOrange: true },
    { src: 'media/orange-cat-orange.gif', isOrange: true },
    { src: 'media/heart.gif', isOrange: false },
    { src: 'media/peach-and-goma-peach.webp', isOrange: false }
];

// Initialize floating hearts - Dreamy & Slow with Orange motif
function createFloatingHearts() {
    const heartCount = 12;

    for (let i = 0; i < heartCount; i++) {
        createSingleHeart(floatingAssets, i * 0.8); // Staggered start
    }
}

// Create a single floating heart with dreamy properties
function createSingleHeart(assets, delay = 0) {
    const heart = document.createElement('div');
    const selectedAsset = assets[Math.floor(Math.random() * assets.length)];
    const isOrange = selectedAsset.isOrange;

    heart.className = 'floating-heart' + (isOrange ? ' orange-heart' : '');

    const img = document.createElement('img');
    img.src = selectedAsset.src;
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.setAttribute('aria-hidden', 'true');
    heart.appendChild(img);

    heart.style.left = `${5 + Math.random() * 90}%`;
    heart.style.animationDelay = `${delay + Math.random() * 4}s`;
    // Slower, dreamier animation (10-16 seconds)
    heart.style.animationDuration = `${10 + Math.random() * 6}s`;
    // Varied sizes, oranges slightly bigger
    const baseSize = isOrange ? 2.4 : 2.0;
    const size = baseSize + Math.random() * 1.2;
    heart.style.width = `${size}rem`;
    heart.style.height = `${size}rem`;

    heartsContainer.appendChild(heart);

    // Clean up after animation completes
    const duration = parseFloat(heart.style.animationDuration) * 1000 + parseFloat(heart.style.animationDelay) * 1000;
    setTimeout(() => {
        if (heart.parentNode) heart.remove();
    }, duration + 1000);
}

// Get safe position for NO button (away from edges and YES button)
function getSafePosition() {
    const btnRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const padding = 20;

    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    let newX, newY;
    let attempts = 0;
    const maxAttempts = 50;

    do {
        newX = padding + Math.random() * (maxX - padding);
        newY = padding + Math.random() * (maxY - padding);
        attempts++;

        // Check if too close to YES button
        const distFromYes = Math.sqrt(
            Math.pow(newX - yesRect.left, 2) +
            Math.pow(newY - yesRect.top, 2)
        );

        if (distFromYes > 150) break;
    } while (attempts < maxAttempts);

    return { x: newX, y: newY };
}

// Dodge the NO button
function dodgeButton() {
    dodgeCount++;

    const { x, y } = getSafePosition();

    // Make button absolute positioning if not already
    if (noBtn.style.position !== 'fixed') {
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${rect.left}px`;
        noBtn.style.top = `${rect.top}px`;
        noBtn.style.zIndex = '10';
    }

    noBtn.classList.add('dodging');
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Show hint
    const hintIndex = Math.min(dodgeCount - 1, hints.length - 1);
    hintText.textContent = hints[hintIndex];

    // Add extra effects after many dodges
    if (dodgeCount > 5) {
        noBtn.style.transform = `rotate(${(Math.random() - 0.5) * 30}deg)`;
    }

    if (dodgeCount > 8) {
        noBtn.style.opacity = `${Math.max(0.3, 1 - (dodgeCount - 8) * 0.1)}`;
    }
}

// Transition to location page
function transitionToLocationPage() {
    if (isTransitioning) return;
    isTransitioning = true;

    // Add exit animation to proposal page
    proposalPage.classList.add('exit');

    setTimeout(() => {
        proposalPage.classList.remove('active', 'exit');
        locationPage.classList.add('active');
        isTransitioning = false;
    }, 400);
}

// Show confirmation modal
function showModal(location) {
    selectedLocation = location;

    const messages = {
        'Ponnani': "Beach date with your Naaranga! 🏖️🍊 Sand, waves, and us!",
        'Edappal': "Cozy vibes in Edappal! 🏡💕 Quality time loading...",
        'Thrissur': "Culture & fun in Thrissur! 🎭 Let's explore together!",
        'Tirur': "Food adventure in Tirur! 🍜 Your Naaranga will treat you!"
    };

    modalText.textContent = messages[location] || `Let's go to ${location}! 💕`;
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    selectedLocation = '';
}

function startBackgroundMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    const playPromise = bgMusic.play();
    if (playPromise) {
        playPromise.catch(() => {});
    }
}

// Send WhatsApp message
function sendWhatsApp() {
    const message = encodeURIComponent(
        `Hey Love! 💕🍊\n\nI picked ${selectedLocation} for our Valentine's date! Can't wait to spend the day with you.\n\nLove,\nYour Kunjan 🍊❤️`
    );

    // Open WhatsApp with prefilled message to specific number
    window.open(`https://wa.me/917356213104?text=${message}`, '_blank');
    closeModal();
}

// Event Listeners

// YES button click
yesBtn.addEventListener('click', () => {
    yesBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        yesBtn.style.transform = 'scale(1)';
        transitionToLocationPage();
    }, 200);
});

// NO button - mouse events (desktop)
noBtn.addEventListener('mouseenter', (e) => {
    e.preventDefault();
    dodgeButton();
});

// NO button - touch events (mobile)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodgeButton();
}, { passive: false });

// Prevent actual click on NO button
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeButton();
});

// Location card clicks
locationCards.forEach(card => {
    card.addEventListener('click', () => {
        const location = card.dataset.location;

        // Add selection animation
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = '';
            showModal(location);
        }, 150);
    });
});

// Modal events
sendWhatsAppBtn.addEventListener('click', sendWhatsApp);
closeModalBtn.addEventListener('click', closeModal);

// Close modal on backdrop click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Prevent scroll bounce on iOS
document.body.addEventListener('touchmove', (e) => {
    if (e.target === document.body) {
        e.preventDefault();
    }
}, { passive: false });

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    // Set up headline glow effect
    const headline = document.querySelector('.main-headline');
    if (headline) {
        headline.setAttribute('data-text', headline.textContent);
    }

    // Continuously spawn new hearts at slower pace (every 4-6 seconds)
    setInterval(() => {
        if (heartsContainer.children.length < 15) {
            createSingleHeart(floatingAssets);
        }
    }, 4000 + Math.random() * 2000);

    document.addEventListener('click', startBackgroundMusic, { once: true });
    document.addEventListener('touchstart', startBackgroundMusic, { once: true });
});
