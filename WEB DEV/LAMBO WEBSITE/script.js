const slider = document.querySelector('.image-slider');
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
}

function updateSlider() {
  const translateXValue = -currentIndex * 100 + '%';
  slider.style.transform = `translateX(${translateXValue})`;
}

setInterval(nextSlide, 5000); // Automatically change slide every 5 seconds
