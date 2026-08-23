// ==========================================================================
// 1. TYPING EFFECT
// ==========================================================================

const typingElement = document.getElementById("typing");

const words = [
  "Frontend Web Developer",
  "AI & ML Student",
  "Python & Java Programmer",
  "Passionate Tech Builder"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Typing characters
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800); // Pause after typing full word
      return;
    }
  } else {
    // Deleting characters
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, 400); // Pause before next word
      return;
    }
  }

  const speed = isDeleting ? 60 : 120;
  setTimeout(typeEffect, speed);
}

// Start typing effect on load
document.addEventListener("DOMContentLoaded", () => {
  if (typingElement) {
    setTimeout(typeEffect, 500);
  }
});


// ==========================================================================
// 2. THEME SWITCHER (WHITE / LIGHT THEME AS DEFAULT WITH DARK MODE TOGGLE)
// ==========================================================================

const themeBtn = document.getElementById("theme-btn");
const themeIcon = themeBtn ? themeBtn.querySelector("i") : null;

function setTheme(isDark) {
  if (isDark) {
    document.body.classList.add("dark");
    if (themeIcon) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    }
    localStorage.setItem("theme_preference", "dark");
  } else {
    document.body.classList.remove("dark");
    if (themeIcon) {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
    localStorage.setItem("theme_preference", "light");
  }
}

// Initialize theme from localStorage (defaults to Light / White background)
const savedTheme = localStorage.getItem("theme_preference");
if (savedTheme === "dark") {
  setTheme(true);
} else {
  setTheme(false); // Default: Pure White background
}

// Toggle on click
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark");
    setTheme(!isCurrentlyDark);
  });
}


// ==========================================================================
// 3. MOBILE MENU TOGGLE
// ==========================================================================

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-item");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("open");
    const menuIcon = menuBtn.querySelector("i");
    if (navMenu.classList.contains("open")) {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-xmark");
    } else {
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    }
  });

  // Close mobile menu when clicking any nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      const menuIcon = menuBtn.querySelector("i");
      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      navMenu.classList.remove("open");
      const menuIcon = menuBtn.querySelector("i");
      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    }
  });
}


// ==========================================================================
// 4. ACTIVE NAV LINK HIGHLIGHTING ON SCROLL
// ==========================================================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let currentSectionId = "";
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSectionId}`) {
      link.classList.add("active");
    }
  });
});