// ==============================
// Typing Animation
// ==============================

const words = [
  "Frontend Developer",
  "Web Designer",
  "JavaScript Developer",
  "React Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typing.textContent = currentWord.substring(0, charIndex++);
  } else {
    typing.textContent = currentWord.substring(0, charIndex--);
  }

  let speed = isDeleting ? 80 : 150;

  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true;
    speed = 1500;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();


// ==============================
// Mobile Menu
// ==============================

const menu = document.querySelector(".menu");
const navLinks = document.querySelector("nav ul");

menu.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// ==============================
// Close Menu After Click
// ==============================

document.querySelectorAll("nav ul li a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

  });

});


// ==============================
// Back To Top Button
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {

    topBtn.style.display = "block";

  } else {

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

});


// ==============================
// Scroll Reveal Animation
// ==============================

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

}, {

  threshold: 0.2

});

document.querySelectorAll(".card,.project,.about-box,form").forEach((el) => {

  el.classList.add("hidden");

  observer.observe(el);

});


// ==============================
// Active Navbar Link
// ==============================

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const top = section.offsetTop - 120;

    const height = section.clientHeight;

    if (scrollY >= top) {

      current = section.getAttribute("id");

    }

  });

  links.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {

      link.classList.add("active");

    }

  });

});