var settingsButton = document.getElementById("Settings");
var settingsDiv = document.getElementById("settings");

// Add click event listener to toggle the settings div
settingsButton.addEventListener("click", function() {
  if (settingsDiv.style.display === "none") {
    settingsDiv.style.display = "block";
  } else {
    settingsDiv.style.display = "none";
  }
});

var chatbox = document.querySelector('.msg-box');
var inputField = document.getElementById('msg-text');

inputField.addEventListener('input', function() {
  chatbox.style.height = 'auto';
  chatbox.style.height = chatbox.scrollHeight + 'px';
});

// Scroll to the bottom of the chatbox when new messages are added
function scrollToBottom() {
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Call scrollToBottom when the page loads or when new messages are added
window.addEventListener('load', scrollToBottom);


