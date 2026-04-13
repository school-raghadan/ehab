// ===== Global State =====
let currentLang = 'ar';
let currentTheme = 'teal';

// ===== DOM Elements =====
const html = document.documentElement;
const body = document.body;
const themeBtn = document.getElementById('themeBtn');
const themeDropdown = document.getElementById('themeDropdown');
const langBtn = document.getElementById('langBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
const filterBtns = document.querySelectorAll('.filter-btn');
const highlightCards = document.querySelectorAll('.highlight-card');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const contactForm = document.getElementById('contactForm');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  // Load saved preferences
  const savedLang = localStorage.getItem('portfolio-lang') || 'ar';
  const savedTheme = localStorage.getItem('portfolio-theme') || 'teal';
  
  setLanguage(savedLang, false);
  setTheme(savedTheme, false);
  
  // Initialize animations
  initScrollAnimations();
});

// ===== Theme Switcher =====
themeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  themeDropdown.classList.toggle('active');
});

document.querySelectorAll('.theme-option').forEach(option => {
  option.addEventListener('click', () => {
    const theme = option.dataset.theme;
    setTheme(theme);
    themeDropdown.classList.remove('active');
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!themeBtn.contains(e.target) && !themeDropdown.contains(e.target)) {
    themeDropdown.classList.remove('active');
  }
});

function setTheme(theme, save = true) {
  currentTheme = theme;
  html.setAttribute('data-theme', theme);
  
  if (save) {
    localStorage.setItem('portfolio-theme', theme);
  }
}

// ===== Language Switcher =====
langBtn.addEventListener('click', () => {
  const newLang = currentLang === 'ar' ? 'en' : 'ar';
  setLanguage(newLang);
});

function setLanguage(lang, save = true) {
  currentLang = lang;
  
  // Update HTML attributes
  html.setAttribute('lang', lang);
  html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  
  // Update button text
  langBtn.querySelector('.lang-text').textContent = lang === 'ar' ? 'EN' : 'عربي';
  
  // Update all translatable elements
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
  
  // Update gallery captions
  document.querySelectorAll('[data-caption-ar][data-caption-en]').forEach(el => {
    el.setAttribute('data-caption', el.getAttribute(`data-caption-${lang}`));
  });
  
  // Update page title
  document.title = lang === 'ar' 
    ? 'ملف إنجاز معلم الفيزياء | العام الدراسي 2025-2026'
    : 'Physics Teacher Portfolio | Academic Year 2025-2026';
  
  if (save) {
    localStorage.setItem('portfolio-lang', lang);
  }
}

// ===== Mobile Menu =====
mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  
  // Animate hamburger to X
  const spans = mobileMenuBtn.querySelectorAll('span');
  if (navLinks.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
  } else {
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  });
});

// ===== Highlights Filter =====
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.dataset.filter;
    
    // Filter cards with animation
    highlightCards.forEach(card => {
      const type = card.dataset.type;
      
      if (filter === 'all' || type === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.3s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== Gallery Lightbox =====
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = currentLang === 'ar' 
      ? item.getAttribute('data-caption-ar') 
      : item.getAttribute('data-caption-en');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    body.style.overflow = 'hidden';
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    closeLightbox();
  }
});

function closeLightbox() {
  lightbox.classList.remove('active');
  body.style.overflow = '';
}

// ===== Contact Form =====
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  };
  
  // Here you would typically send the data to a server
  console.log('Form submitted:', data);
  
  // Show success message
  const successMsg = currentLang === 'ar' 
    ? 'شكراً لتواصلك معنا! سنرد عليك قريباً.'
    : 'Thank you for contacting us! We will respond soon.';
  
  alert(successMsg);
  contactForm.reset();
});

// ===== Scroll Animations =====
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Animate sections
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
  
  // Make hero visible immediately
  document.querySelector('.hero').style.opacity = '1';
  document.querySelector('.hero').style.transform = 'translateY(0)';
}

// ===== Header Scroll Effect =====
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.3)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== CSS Animation Keyframes (added via JS) =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
