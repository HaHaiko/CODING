AOS.init();

//FOUNDERS ANIMATION
const founderAni = document.querySelectorAll(".foundercard");

founderAni.forEach((founder, index) => {
  founder.dataset.aos = "fade-right";
  founder.dataset.aosDuration = 5000;
  founder.dataset.aosDelay = index * 100;
  founder.dataset.offset = -window.innerHeight;
  founder.dataset.aosEasing = "ease-in-out";
});

AOS.init({
  // Global settings:
  disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
  startEvent: "DOMContentLoaded", // name of the event dispatched on the document, that AOS should initialize on
  initClassName: "aos-init", // class applied after initialization
  animatedClassName: "aos-animate", // class applied on animation
  useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
  disableMutationObserver: false, // disables automatic mutations' detections (advanced)
  debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
  throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)

  // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
  offset: 120, // offset (in px) from the original trigger point
  delay: 0, // values from 0 to 3000, with step 50ms
  duration: 400, // values from 0 to 3000, with step 50ms
  easing: "ease", // default easing for AOS animations
  once: false, // whether animation should happen only once - while scrolling down
  mirror: false, // whether elements should animate out while scrolling past them
  anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
});

// SMOOTH SCROLLING FOR NAVIGATION LINKS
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

//CONNECT WALLET
const connectWalletButton = document.getElementById("connect-wallet");

connectWalletButton.addEventListener("click", async () => {
  console.log("Connect Wallet button clicked");
  if (window.ethereum) {
    try {
      console.log("Requesting accounts...");
      const address = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      console.log("Accounts received:", address);
      const formattedAddress = `${address[0].slice(0, 2)}...${address[0].slice(
        -4
      )}`;
      connectWalletButton.innerText = formattedAddress;
    } catch (error) {
      console.error("Error requesting accounts:", error);
      connectWalletButton.innerText = "Error connecting to wallet";
    }
  } else {
    console.log("MetaMask not installed");
    connectWalletButton.innerText = "Please install MetaMask";
  }
});

// LOTTIE ANIMATION
const animation = lottie.loadAnimation({
  container: document.getElementById("lottie-animation"),
  path: "https://lottie.host/4ca53251-401c-4b5c-ac63-c8fccde0d892/jpDPy9KyzV.json", // replace with your animation file URL
  renderer: "svg",
  loop: false,
  autoplay: false,
});

let isPlaying = false;

document.getElementById("lottie-animation").addEventListener("click", () => {
  if (!isPlaying) {
    animation.play();
    isPlaying = true;
  } else {
    animation.setDirection(-1);
    animation.play();
    animation.onComplete = () => {
      animation.setDirection(1);
    };
    isPlaying = false;
  }
});

const sidebar = document.querySelector(".sidebar");
const lottieAnimation = document.querySelector("#lottie-animation");

lottieAnimation.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

//PARALLAX EFFECT
const parallax_el = document.querySelectorAll(".parallax");

let xValue = 0,
  yValue = 0;

window.addEventListener("mousemove", (e) => {
  xValue = e.clientX - window.innerWidth / 2;
  yValue = e.clientY - window.innerHeight / 2;

  parallax_el.forEach((el) => {
    let speedx = el.dataset.speedx;
    let speedy = el.dataset.speedy;

    el.style.transform = `translateX(calc(-50% + ${
      xValue * speedx
    }px)) translateY(calc(-50% + ${yValue * speedy}px))`;
  });
});

// SOCIAL ICONS ANIMATION
const iconsContainer = document.querySelector(".icons-container");

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight && rect.bottom >= 0;
}

window.addEventListener("scroll", () => {
  if (isElementInViewport(iconsContainer)) {
    const icons = iconsContainer.children;
    for (const icon of icons) {
      icon.classList.add("animate-icons");
    }
  } else {
    const icons = iconsContainer.children;
    for (const icon of icons) {
      icon.classList.remove("animate-icons");
    }
  }
});
