var hamburger = document.getElementById('hamburger');
var navLinks   = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});


var allNavLinks = document.querySelectorAll('.nav-links a');
allNavLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});



var sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function () {
  var scrollPos = window.scrollY + 80; 

  sections.forEach(function (section) {
    var top    = section.offsetTop;
    var height = section.offsetHeight;
    var id     = section.getAttribute('id');

  
    var navLink = document.querySelector('.nav-links a[href="#' + id + '"]');

    if (navLink) {
      if (scrollPos >= top && scrollPos < top + height) {
      
        allNavLinks.forEach(function (l) {
          l.style.color = '';
          l.style.fontWeight = '';
        });
 
        navLink.style.color = '#5a9e6f';
        navLink.style.fontWeight = '700';
      }
    }
  });
});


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

var animItems = document.querySelectorAll(
  '.skill-card, .project-card, .education-card, .contact-row, .about-text, .home-text'
);

animItems.forEach(function (el) {
  el.classList.add('fade-item');
});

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