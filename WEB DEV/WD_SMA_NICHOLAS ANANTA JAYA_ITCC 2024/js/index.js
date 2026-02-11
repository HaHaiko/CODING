// NAVBAR
const navLinks = document.querySelectorAll('nav a[href*="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

// HERO
var typed = new Typed('#animated-text', {
  strings: ['Hephaestus adalah platform pembelajaran digital yang dinamai sesuai dengan dewa inovasi dalam mitologi Yunani, yang dikenal sebagai pencipta teknologi dan penemu terhebat. Kami mengambil inspirasi dari semangat inovasi ini untuk mempersiapkan generasi muda menghadapi tantangan teknologi di era Web 5.0.'], // Replace with your desired text
  typeSpeed: 40, // Adjust the typing speed
  backSpeed: 40, // Adjust the backspace speed
  loop: true, // Set to true to loop the animation
  loopCount: Infinity, // Set to Infinity to loop indefinitely
  showCursor: false, // Set to true to show the cursor
  cursorChar: '_', // Replace with your desired cursor character
});

// PARTNERSHIP
const scrollers = document.querySelectorAll(".scroller");

// If a user hasn't opted in for recuded motion, then we add the animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    // add data-animated="true" to every `.scroller` on the page
    scroller.setAttribute("data-animated", true);

    // Make an array from the elements within `.scroller-inner`
    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);

    // For each item in the array, clone it
    // add aria-hidden to it
    // add it into the `.scroller-inner`
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}

//COURSES
