document.addEventListener('DOMContentLoaded', () => {
  /* 1. NAVIGATSIYA INDIKATORI */
  const navItems = document.querySelectorAll('.nav-links li, .nav-container a');
  const indicator = document.querySelector('.indicator');

  function updateIndicator(element) {
    if (!indicator || !element) return;
    // Agar element li bo'lsa ichidagi a ni oladi, aks holda elementning o'zini
    const target = element.tagName === 'LI' ? element.querySelector('a') : element;
    if (target) {
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.left = `${target.offsetLeft}px`;
    }
  }

  const activeItem = document.querySelector('.nav-links .active, .nav-container .active');
  if (activeItem) {
    updateIndicator(activeItem);
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Agar silliq o'tish (smooth scroll) HTML CSS da berilgan bo'lsa preventDefault shart emas
      navItems.forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      updateIndicator(item);
    });
  });

  window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.nav-links .active, .nav-container .active');
    if (currentActive) updateIndicator(currentActive);
  });

  /* 2. 24 SOATLIK TAYMER */
  const DAY_IN_MS = 24 * 60 * 60 * 1000;

  function getTargetTime() {
    let target = localStorage.getItem('countdownTarget');
    const now = Date.now();

    if (!target || now >= parseInt(target)) {
      target = now + DAY_IN_MS;
      localStorage.setItem('countdownTarget', target);
    }
    return parseInt(target);
  }

  function updateTimer() {
    const now = Date.now();
    let target = getTargetTime();
    let diff = target - now;

    if (diff <= 0) {
      target = now + DAY_IN_MS;
      localStorage.setItem('countdownTarget', target);
      diff = DAY_IN_MS;
    }

    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('minutes');
    const secsEl = document.getElementById('seconds');

    if (daysEl) daysEl.textContent = '00';
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  setInterval(updateTimer, 1000);
  updateTimer();

  /* 3. KOSMIK ANIMATSIYA VA 3D TILT EFFECT */
  const box = document.getElementById('spaceBox');
  const logo = document.getElementById('logo');
  const starsContainer = document.getElementById('starsContainer');

  if (box && starsContainer) {
    // Yulduzlar yaratish
    const starCount = 40;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      const size = Math.random() * 3 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 2}s`;
      starsContainer.appendChild(star);
    }
  }

  if (box && logo) {
    let posX = 20;
    let posY = 20;
    let vx = 1.5;
    let vy = 1.2;
    let isAnimating = false;

    function moveLogo() {
      const boxWidth = box.clientWidth;
      const boxHeight = box.clientHeight;
      const logoWidth = logo.offsetWidth || 100;
      const logoHeight = logo.offsetHeight || 40;

      posX += vx;
      posY += vy;

      if (posX + logoWidth >= boxWidth || posX <= 0) {
        vx = -vx;
        posX = Math.max(0, Math.min(posX, boxWidth - logoWidth));
      }

      if (posY + logoHeight >= boxHeight || posY <= 0) {
        vy = -vy;
        posY = Math.max(0, Math.min(posY, boxHeight - logoHeight));
      }

      logo.style.transform = `translate3d(${posX}px, ${posY}px, 20px)`;
      requestAnimationFrame(moveLogo);
    }

    function startAnimation() {
      if (!isAnimating) {
        isAnimating = true;
        requestAnimationFrame(moveLogo);
      }
    }

    if (logo.complete) {
      startAnimation();
    } else {
      logo.onload = startAnimation;
    }

    // 3D Tilt harakati
    box.addEventListener('mousemove', (e) => {
      const rect = box.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -15;
      const rotateY = ((x - centerX) / centerX) * 15;

      box.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    box.addEventListener('mouseleave', () => {
      box.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
  }

  /* 4. THEME TOGGLE (MANGU SAQLANUVCHI DARK/LIGHT REJIM) */
  const themeToggleBtn = document.getElementById('themeToggle');
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');

  if (themeToggleBtn) {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
      document.body.classList.add('light-mode');
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'inline-block';
    }

    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLightMode = document.body.classList.contains('light-mode');

      if (isLightMode) {
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'inline-block';
        localStorage.setItem('theme', 'light');
      } else {
        if (sunIcon) sunIcon.style.display = 'inline-block';
        if (moonIcon) moonIcon.style.display = 'none';
        localStorage.setItem('theme', 'dark');
      }
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalSelect = document.getElementById('modalSelect');
  const cardLinks = document.querySelectorAll('.card-link');
  const applicationForm = document.getElementById('applicationForm');

  cardLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const directionName = link.getAttribute('data-direction') || 'Ariza';
      
      modalTitle.innerText = `${directionName} - Ariza`;
      if (modalSelect) modalSelect.value = directionName;

      modalOverlay.classList.add('active');
    });
  });

  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  if (applicationForm) {
    applicationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modalOverlay.classList.remove('active');
      applicationForm.reset();
    });
  }
});