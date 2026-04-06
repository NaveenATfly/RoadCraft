/**
 * RoadCraft Pvt. Ltd. — Main JavaScript
 * Handles: Navbar, Mobile Menu, Counters, Projects, Forms, Back-to-top
 */

/* =============================================
   1. INITIALISE AOS (Animate On Scroll)
============================================= */
document.addEventListener('DOMContentLoaded', function () {
  AOS.init({
    once: true,
    offset: 60,
    easing: 'ease-out-cubic',
    duration: 700,
  });

  initNavbar();
  initMobileMenu();
  initCounters();
  initProjects();
  initActiveNavLink();
  initBackToTop();
  initFileUploadLabel();
});

/* =============================================
   2. NAVBAR — scroll effect
============================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* =============================================
   3. MOBILE MENU — toggle
============================================= */
function initMobileMenu() {
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobile();
    }
  });
}

/**
 * Close mobile menu (also called inline from HTML anchor tags)
 */
function closeMobile() {
  document.getElementById('hamburger').classList.remove('active');
  document.getElementById('mobileMenu').classList.remove('open');
}

/* =============================================
   4. COUNTER ANIMATION (hero stats)
============================================= */
function initCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (c) {
    observer.observe(c);
  });
}

function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const duration = 2000; // ms
  const start    = performance.now();

  function update(time) {
    const progress = Math.min((time - start) / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + '+';
    }
  }

  requestAnimationFrame(update);
}

/* =============================================
   5. PROJECTS DATA & RENDERING
============================================= */
const PROJECTS = [
  {
    id: 1,
    category: 'large',
    scale: 'Large',
    name: 'NH-45 Highway Expansion',
    location: 'Villupuram – Salem, TN',
    length: '48 KM',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80',
    desc: 'Four-lane highway expansion with median, drainage, and road markings.',
  },
  {
    id: 2,
    category: 'medium',
    scale: 'Medium',
    name: 'SRM University Campus Roads',
    location: 'Kattankulathur, Chennai',
    length: '8 KM',
    year: '2022',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    desc: 'Internal road network and parking lot asphalt laying for university campus.',
  },
  {
    id: 3,
    category: 'small',
    scale: 'Small',
    name: 'Panchayat Village Road',
    location: 'Thiruvannamalai District',
    length: '2.4 KM',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    desc: 'Rural village road under PMGSY scheme with proper drainage and footpath.',
  },
  {
    id: 4,
    category: 'large',
    scale: 'Large',
    name: 'TIDEL Park Access Road',
    location: 'Coimbatore, TN',
    length: '22 KM',
    year: '2022',
    img: 'https://images.unsplash.com/photo-1573155993874-d5d48af862ba?w=600&q=80',
    desc: 'Industrial corridor access road with heavy-load asphalt for logistics vehicles.',
  },
  {
    id: 5,
    category: 'medium',
    scale: 'Medium',
    name: 'Residential Colony Road Network',
    location: 'Tambaram, Chennai',
    length: '5.8 KM',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
    desc: 'Complete road infrastructure for 800-plot residential layout with kerbing.',
  },
  {
    id: 6,
    category: 'small',
    scale: 'Small',
    name: 'School & Hospital Access Road',
    location: 'Cuddalore, TN',
    length: '1.2 KM',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    desc: 'Emergency repair and resurfacing of school and hospital approach roads.',
  },
];

function initProjects() {
  renderProjects('all');
}

/**
 * Render project cards filtered by category.
 * @param {string} category - 'all' | 'small' | 'medium' | 'large'
 */
function renderProjects(category) {
  const grid     = document.getElementById('projectsGrid');
  const filtered = category === 'all'
    ? PROJECTS
    : PROJECTS.filter(function (p) { return p.category === category; });

  grid.innerHTML = filtered.map(function (p) {
    return `
      <div class="project-card" data-aos="fade-up">
        <div class="project-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="project-scale">${p.scale} Scale</span>
        </div>
        <div class="project-info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="project-meta">
            <span><i class="fas fa-map-marker-alt"></i>${p.location}</span>
            <span><i class="fas fa-road"></i>${p.length}</span>
            <span><i class="fas fa-calendar-alt"></i>${p.year}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-trigger AOS for newly added elements
  AOS.refresh();
}

/**
 * Filter button click handler (called inline from HTML).
 * @param {string} category
 * @param {HTMLElement} btn
 */
function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');
  renderProjects(category);
}

/* =============================================
   6. FORM SUBMISSION (simulated)
============================================= */
/**
 * Handle form submit with loading state then success message.
 * @param {Event}  e
 * @param {string} wrapperId  - ID of the card that wraps form + heading
 * @param {string} successId  - ID of the success div
 */
function submitForm(e, wrapperId, successId) {
  e.preventDefault();

  const wrapper = document.getElementById(wrapperId);
  const success = document.getElementById(successId);
  const form    = wrapper.querySelector('form');
  const btn     = form.querySelector('button[type="submit"]');

  // Loading state
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled  = true;

  // Simulate network delay
  setTimeout(function () {
    form.style.display = 'none';

    // Hide card heading too if present
    var heading = wrapper.querySelector('h3');
    if (heading) heading.style.display = 'none';

    success.style.display = 'block';
  }, 1500);
}

/* =============================================
   7. ACTIVE NAV LINK ON SCROLL
============================================= */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(function (s) {
    sectionObserver.observe(s);
  });
}

/* =============================================
   8. BACK TO TOP BUTTON
============================================= */
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
}

/* =============================================
   9. FILE UPLOAD LABEL FEEDBACK
============================================= */
function initFileUploadLabel() {
  const fileInput = document.getElementById('fileUpload');
  if (!fileInput) return;

  fileInput.addEventListener('change', function () {
    const label = fileInput.closest('.file-upload');
    const p     = label.querySelector('p');
    if (fileInput.files.length > 0) {
      p.textContent = '✓ ' + fileInput.files[0].name;
    }
  });
}
