// ================================================
//   KLOYD MOLINA — PORTFOLIO JAVASCRIPT
//   Simple & beginner-friendly comments included!
// ================================================


// -----------------------------------------------
// 1. MOBILE HAMBURGER MENU
//    Toggles the nav links open/closed on mobile
// -----------------------------------------------

// Get the hamburger button and nav links list
var hamburger = document.getElementById('hamburger');
var navLinks   = document.getElementById('navLinks');

// When hamburger is clicked, toggle the "open" class
hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// Close the menu when a nav link is clicked
var allNavLinks = document.querySelectorAll('.nav-links a');
allNavLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});


// -----------------------------------------------
// 2. HIGHLIGHT ACTIVE NAV LINK WHILE SCROLLING
//    Adds a green color to the current section link
// -----------------------------------------------

// Get all sections that have an id
var sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function () {
  var scrollPos = window.scrollY + 80; // 80px offset for fixed navbar

  sections.forEach(function (section) {
    var top    = section.offsetTop;
    var height = section.offsetHeight;
    var id     = section.getAttribute('id');

    // Find the matching nav link
    var navLink = document.querySelector('.nav-links a[href="#' + id + '"]');

    if (navLink) {
      if (scrollPos >= top && scrollPos < top + height) {
        // Remove active from all links first
        allNavLinks.forEach(function (l) {
          l.style.color = '';
          l.style.fontWeight = '';
        });
        // Highlight the current one
        navLink.style.color = '#5a9e6f';
        navLink.style.fontWeight = '700';
      }
    }
  });
});


// -----------------------------------------------
// 3. CONTACT FORM — fake submit with success msg
//    (No backend needed — just shows a message)
// -----------------------------------------------

var contactForm = document.getElementById('contactForm');
var successMsg  = document.getElementById('successMsg');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // stops the page from refreshing

  // Show the success message
  successMsg.classList.add('show');

  // Clear all form fields
  contactForm.reset();

  // Hide the success message after 4 seconds
  setTimeout(function () {
    successMsg.classList.remove('show');
  }, 4000);
});


// -----------------------------------------------
// 4. FADE-IN ANIMATION ON SCROLL
//    Elements gently appear as you scroll down
// -----------------------------------------------

// Add fade-in style to the page
var style = document.createElement('style');
style.textContent = `
  .fade-item {
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-item.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

// Add the class to cards and content blocks
var animItems = document.querySelectorAll(
  '.skill-card, .project-card, .education-card, .contact-row, .about-text, .home-text'
);

animItems.forEach(function (el) {
  el.classList.add('fade-item');
});

// Watch for elements entering the screen
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

animItems.forEach(function (el) {
  observer.observe(el);
});