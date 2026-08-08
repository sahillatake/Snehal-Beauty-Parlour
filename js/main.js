(function () {
  'use strict';

  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const header = document.getElementById('header');

  let overlay = document.querySelector('.nav-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
  }

  function openMenu() {
    hamburger.classList.add('active');
    nav.classList.add('active');
    overlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (nav.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      closeMenu();
    }
  });

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 2px 20px rgba(74, 21, 33, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* Hero Carousel - auto scroll every 1.5 seconds */
  const carousel = document.getElementById('heroCarousel');
  const dotsContainer = document.getElementById('heroDots');

  if (carousel) {
    const slides = carousel.querySelectorAll('.hero__slide');
    let currentSlide = 0;
    let carouselInterval;

    slides.forEach(function (_, index) {
      const dot = document.createElement('button');
      dot.className = 'hero__dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (index + 1));
      dot.addEventListener('click', function () {
        goToSlide(index);
        resetInterval();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.hero__dot');

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = index;
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % slides.length);
    }

    function resetInterval() {
      clearInterval(carouselInterval);
      carouselInterval = setInterval(nextSlide, 1500);
    }

    carouselInterval = setInterval(nextSlide, 1500);

    carousel.addEventListener('mouseenter', function () {
      clearInterval(carouselInterval);
    });

    carousel.addEventListener('mouseleave', function () {
      resetInterval();
    });
  }

  /* Booking Form - submit via WhatsApp */
  const bookingForm = document.getElementById('bookingForm');
  const WHATSAPP_NUMBER = '919876543210';

  if (bookingForm) {
    const dateInput = document.getElementById('bookingDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const email = document.getElementById('bookingEmail').value.trim();
      const centre = document.getElementById('bookingCentre').value;
      const service = document.getElementById('bookingService').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const guests = document.getElementById('bookingGuests').value;
      const message = document.getElementById('bookingMessage').value.trim();

      let text = '*New Booking Request - Snehal Beauty Parlour*\n\n';
      text += '*Name:* ' + name + '\n';
      text += '*Phone:* ' + phone + '\n';
      if (email) text += '*Email:* ' + email + '\n';
      text += '*Centre:* ' + centre + '\n';
      text += '*Service:* ' + service + '\n';
      text += '*Date:* ' + date + '\n';
      text += '*Time:* ' + time + '\n';
      text += '*People:* ' + guests + '\n';
      if (message) text += '*Special Requests:* ' + message + '\n';

      const whatsappUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
      window.open(whatsappUrl, '_blank');
    });
  }
})();
