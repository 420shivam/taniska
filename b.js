// 1. **Personalization Variables**
const girlfriendName = "Taniska"; // <<< Your Girlfriend's Name
const personalizedMessage = `Happy Birthday, my dearest ${girlfriendName}! You are the most amazing person I know. I hope your day is filled with joy and laughter!`;
// --------------------------------------------------

// Get the elements from the HTML
const greetingElement = document.getElementById('greeting');
const messageElement = document.getElementById('message');
const loveNoteElement = document.querySelector('.love-note');
const cardElement = document.querySelector('.card');
const revealButton = document.getElementById('reveal-button');
const heartArea = document.querySelector('.heart-animation-area');

// 2. **Update Initial Content**
greetingElement.textContent = `Happy Birthday, ${girlfriendName}! 🎉`;
messageElement.textContent = personalizedMessage;


// 3. **The Interaction Logic (On Button Click)**
revealButton.addEventListener('click', function() {
    
    // 1. Reveal the message content on the current page
    cardElement.classList.add('active'); 
    messageElement.classList.add('revealed'); 
    loveNoteElement.classList.add('revealed'); 
    
    // 2. Temporarily change button appearance
    revealButton.disabled = true;
    revealButton.textContent = "Redirecting...";
    revealButton.style.backgroundColor = "#ffc107";
    
    // 3. Open the new surprise page after a slight delay
    setTimeout(() => {
        // This opens the surprise.html page in a new tab/window
        window.open('S.html', '_blank'); 
    }, 1500); // Waits 1.5 seconds for the message to fully fade in
});


// 4. **HEART ANIMATION GENERATOR**
const numberOfHearts = 40; 

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️'; 
    
    // Randomize position, speed, and start time
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 5 + 8 + 's'; 
    heart.style.animationDelay = Math.random() * 8 + 's';
    
    heartArea.appendChild(heart);
    
    // Clean up hearts after they finish animation
    setTimeout(() => {
        heart.remove();
    }, 15000); 
}

// Generate the initial set and continuous flow
for (let i = 0; i < numberOfHearts; i++) {
    createHeart();
}
setInterval(createHeart, 500);