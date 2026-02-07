const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heartsContainer = document.getElementById('heartsContainer');
const successMessage = document.getElementById('successMessage');
const proposalCard = document.querySelector('.proposal-card');

let noClickCount = 0;
const maxNoClicks = 5;

// Handle Yes button
yesBtn.addEventListener('click', () => {
    // Hide the card and show success message
    proposalCard.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    // Create falling hearts
    createHearts();
});

// Handle No button
noBtn.addEventListener('click', (e) => {
    if (noBtn.classList.contains('disabled')) {
        return;
    }
    
    noClickCount++;
    
    if (noClickCount >= maxNoClicks) {
        // Disable the button after max clicks
        noBtn.classList.add('disabled');
        noBtn.textContent = "I won't move anymore!";
        return;
    }
    
    // Move the button to a random location
    moveButtonRandomly();
});

// Move button to random location
function moveButtonRandomly() {
    const randomX = Math.random() * (window.innerWidth - 150);
    const randomY = Math.random() * (window.innerHeight - 60);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Create falling hearts animation
function createHearts() {
    // Create multiple hearts
    const heartCount = 50;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = '❤️';
            
            // Random horizontal position
            const startX = Math.random() * window.innerWidth;
            const startY = -50;
            
            heart.style.left = startX + 'px';
            heart.style.top = startY + 'px';
            
            // Random horizontal drift (translation)
            const drift = (Math.random() - 0.5) * 200;
            heart.style.setProperty('--tx', drift + 'px');
            
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation completes
            setTimeout(() => heart.remove(), 3000);
        }, i * 50); // Stagger the hearts
    }
}

// Move No button away on hover to prevent clicking
noBtn.addEventListener('mouseover', () => {
    if (!noBtn.classList.contains('disabled')) {
        // Always move away when hovering
        moveButtonRandomly();
    }
});

// Extra safety: prevent clicking by moving away on mousedown
noBtn.addEventListener('mousedown', (e) => {
    if (!noBtn.classList.contains('disabled')) {
        e.preventDefault();
        moveButtonRandomly();
    }
});
