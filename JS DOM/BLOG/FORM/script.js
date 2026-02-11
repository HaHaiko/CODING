const submitBtn = document.getElementById('submit-btn');
const modalContainer = document.getElementById('modal-container');

submitBtn.addEventListener('click', function(event) {
    event.preventDefault();
    modalContainer.style.display = 'flex'; /* Show the modal */
});