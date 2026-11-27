
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Dark and Light Mode
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("portfolioTheme") === "light") {
  document.body.classList.add("light-mode");
}

function updateThemeIcon() {
  themeToggle.textContent =
    document.body.classList.contains("light-mode") ? "🌙" : "☀";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const currentTheme =
    document.body.classList.contains("light-mode") ? "light" : "dark";

  localStorage.setItem("portfolioTheme", currentTheme);
  updateThemeIcon();
});

// Typing Animation
const typingElement = document.getElementById("typing");
const words = [
  "College Student",
  "Web Developer",
  "Creative Learner",
  "Future Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 55 : 100;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1200;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeEffect();
} else {
  typingElement.textContent = words[0];
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => element.classList.add("show"));
}

// Animate Skill Bars
const skillBars = document.querySelectorAll(".skill-bar div");

if ("IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = getComputedStyle(bar).getPropertyValue("--level");
        observer.unobserve(bar);
      }
    });
  }, {
    threshold: 0.5
  });

  skillBars.forEach(bar => skillObserver.observe(bar));
} else {
  skillBars.forEach(bar => {
    bar.style.width = getComputedStyle(bar).getPropertyValue("--level");
  });
}

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  formMessage.textContent =
    "Thank you, " + name + "! Your form has been validated. This demo does not send emails.";

  contactForm.reset();
});

// Automatically Update Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
