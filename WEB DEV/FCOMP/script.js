let clickCounter = 0;
const counterElement = document.getElementById('counter');
const imageElement = document.getElementById('image');

// Array of random images (Replace with your actual image paths)
const randomImages = [
    '/assets/image_02.jpeg', '/assets/image_03.jpeg', '/assets/image_04.jpeg', '/assets/image_05.jpeg', '/assets/image_06.jpeg', '/assets/image_07.jpeg'
];

function handleClick() {
    clickCounter++;
    counterElement.textContent = clickCounter;
}

function handleMouseDown() {
    // Change to a random image when mouse is pressed
    const randomIndex = Math.floor(Math.random() * randomImages.length);
    imageElement.src = randomImages[randomIndex];
}

function handleMouseUp() {
    // Revert back to the default image when mouse is released
    imageElement.src = '/assets/image_01.jpeg';
}

function copyText() {
    const textToCopy = document.getElementById('copyDiv').innerText;

    // Use the Clipboard API to copy text
    navigator.clipboard.writeText(textToCopy).then(() => {
        const statusElement = document.getElementById('copyStatus');
        statusElement.textContent = 'Text copied to clipboard!';
        
        // Clear the message after 2 seconds
        setTimeout(() => {
            statusElement.textContent = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy text. Please try again.');
    });
}

// Create a new audio object
const clickSound = new Audio('/assets/comedy_pop_finger_in_mouth_001.mp3');

// Modify the handleClick function to play the sound
function handleClick() {
    clickCounter++;
    counterElement.textContent = clickCounter;

    // Create a new audio object for each click
    const clickSound = new Audio('/assets/comedy_pop_finger_in_mouth_001.mp3');
    clickSound.play(); // Play the sound when clicked
}

