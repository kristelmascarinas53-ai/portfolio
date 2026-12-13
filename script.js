// ===== 1. MOBILE MENU =====
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

menuBtn.addEventListener('click', function () {
  nav.classList.toggle('open');
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('open');
  });
});

// ===== 2. ACTIVE NAV LINK + BACK-TO-TOP BUTTON =====
const topBtn = document.getElementById('topBtn');

function updateActiveLink() {
  let current = '';

  navLinks.forEach(function (link) {
    const id = link.getAttribute('href').replace('#', '');
    const section = document.getElementById(id);

    if (section && window.scrollY >= section.offsetTop - 140) {
      current = id;
    }
  });

  // when scrolled to the very bottom, highlight the last link
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
    current = navLinks[navLinks.length - 1].getAttribute('href').replace('#', '');
  }

  navLinks.forEach(function (link) {
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  topBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

topBtn.addEventListener('click', function () {
  window.scrollTo(0, 0);
});

// ===== 3. CONTACT FORM VALIDATION =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9+\-\s]{7,15}$/;

  if (name === '' || email === '' || phone === '' || subject === '' || message === '') {
    showMessage('Please fill in all fields.', 'error');
  } else if (!emailPattern.test(email)) {
    showMessage('Please enter a valid email address.', 'error');
  } else if (!phonePattern.test(phone)) {
    showMessage('Please enter a valid phone number.', 'error');
  } else {
    showMessage('Thank you, ' + name + '! Your message has been sent.', 'success');
    form.reset();
  }
});

function showMessage(text, type) {
  formMsg.textContent = text;
  formMsg.className = 'form-msg ' + type;
}

// ===== 4. AUTO YEAR IN FOOTER =====
document.getElementById('year').textContent = new Date().getFullYear();