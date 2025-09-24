document.addEventListener('DOMContentLoaded', () => {
  // --- Preloader Logic ---
  const preloader = document.querySelector('.preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1000);
  });

  // --- Hero Load Animation ---
  const heroElements = document.querySelectorAll('.hero-anim');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, index * 200);
  });

  // --- Hamburger Menu ---
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-links li a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });

  // --- Contact Form to WhatsApp ---
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const whatsappMessage = `
      *New Inquiry from Website*

      *Name:* ${name}
      *Email:* ${email}
      *Phone:* ${phone}
      *Subject:* ${subject}
      *Message:* ${message}
    `;
    const whatsappUrl = `https://wa.me/233539573712?text=${encodeURIComponent(whatsappMessage.trim())}`;
    window.open(whatsappUrl, '_blank');
  });

  // --- Testimonials Slider ---
  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    function updateSliderPosition() {
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex < cards.length - 1) ? currentIndex + 1 : 0;
      updateSliderPosition();
    });

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex > 0) ? currentIndex - 1 : cards.length - 1;
      updateSliderPosition();
    });
  }

  // --- Combined Scroll Event Handler ---
  const header = document.querySelector("header");
  const backToTopButton = document.querySelector(".back-to-top");
  const sections = document.querySelectorAll("section[id]");
  const navLi = document.querySelectorAll(".nav-links li a");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Header Scroll Effect
    header.classList.toggle("scrolled", scrollY > 50);

    // Back to Top Button Logic
    backToTopButton.classList.toggle("visible", scrollY > 300);

    // Active Nav Link on Scroll
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });
    navLi.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href").includes(current)) {
        a.classList.add("active");
      }
    });
  });

  // --- Intersection Observer for Animations ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".property").forEach((el) => observer.observe(el));

  // --- Lightbox Gallery Logic ---
  const galleryImages = document.querySelectorAll('.property img');
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtnLightbox = document.querySelector('.lightbox-prev');
    const nextBtnLightbox = document.querySelector('.lightbox-next');
    let currentImageIndex;

    const openLightbox = (index) => { /* ... (lightbox functions) ... */ };
    // ... (rest of lightbox logic)
  }

  // --- Card Button Click Animation ---
  const propertyButtons = document.querySelectorAll('.property-content button');
  propertyButtons.forEach(button => {
    button.addEventListener('click', function() {
      const card = this.closest('.property');
      card.classList.add('selected');
      setTimeout(() => card.classList.remove('selected'), 400);
    });
  });
});