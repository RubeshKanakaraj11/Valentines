const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heartsContainer = document.getElementById('heartsContainer');
const successMessage = document.getElementById('successMessage');
const proposalCard = document.querySelector('.proposal-card');

let noClickCount = 0;

// Array of messages for the No button
const noMessages = [
    "Are you sure?",
    "Really sure?",
    "Are you SURE you're sure?",
    "Pretty pretty please?",
    "Just think about it... 🥺",
    "If you say no, I'll be really sad 😢",
    "Pookie, please... 💔",
    "Give us a chance! ❤️",
    "Say yes already! 😭",
    "You're breaking my heart... 💔"
];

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
    // Change the text of the No button - loop through messages
    noBtn.textContent = noMessages[noClickCount % noMessages.length];
    noClickCount++;
});

// Prevent clicking on No button with hover (extra challenge)
noBtn.addEventListener('mouseover', () => {
    if (!noBtn.classList.contains('disabled')) {
        // Optional: You can add a slight movement effect here
        // Uncomment the lines below if you want the button to move a bit on hover
        // const randomX = (Math.random() - 0.5) * 20;
        // const randomY = (Math.random() - 0.5) * 20;
        // noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }
});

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
