document.addEventListener('DOMContentLoaded', function () {

  /* ===== Nav: keep clicked/current page highlighted ===== */
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkFile = href.split('/').pop().toLowerCase();

    if (linkFile && (linkFile === currentFile ||
       (currentFile === '' && (linkFile === 'index.html' || linkFile === 'index')))) {
      link.classList.add('active');
    }

    link.addEventListener('click', function () {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ===== Carousel -> change header background to match active slide ===== */
  const header = document.querySelector('.header-wrapper');
  const carousel = document.getElementById('heroCarousel');

  if (header && carousel) {
    const slideToImage = {
      bg1: 'images/bgimg2.jpg',
      bg2: 'images/bg1.jpeg',
      bg3: 'images/bgimg1.jpg'
    };

    function setHeaderBgForActiveSlide() {
      const active = carousel.querySelector('.carousel-item.active');
      if (!active) return;
      for (const cls in slideToImage) {
        if (active.classList.contains(cls)) {
          header.style.backgroundImage = `url("${slideToImage[cls]}")`;
          header.style.backgroundSize = 'cover';
          header.style.backgroundPosition = 'center';
          header.style.backgroundRepeat = 'no-repeat';
          return;
        }
      }
    }

    setHeaderBgForActiveSlide();
    carousel.addEventListener && carousel.addEventListener('slid.bs.carousel', setHeaderBgForActiveSlide);

    const mutationObserver = new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.attributeName === 'class') {
          setHeaderBgForActiveSlide();
          break;
        }
      }
    });
    carousel.querySelectorAll('.carousel-item').forEach(item => mutationObserver.observe(item, { attributes: true }));
  }

  /* ===== Generic heading animation handler ===== */
  const headings = [
    { text: "Top Categories / Subjects", elementId: "animatedText", sectionId: "top-cat-section" },
    { text: "Top Authors", elementId: "animatedTextAuthors", sectionId: "top-authors-section" },
    { text: "Featured Free & Paid Notes", elementId: "animatedTextNotes", sectionId: "notes-section" },
    { text: "About Us", elementId: "animatedTextAbout", sectionId: "about-section" }
  ];

  const BAR_ANIM_MS = 1000; // must match your CSS .bar animation
  const TYPING_SPEED = 80;  // ms per character

  function animateHeading(element, text) {
    if (!element) return;
    let typingInterval = null;

    element.textContent = "";
    element.classList.remove('animated');
    void element.offsetWidth; // reflow to restart CSS animation
    element.classList.add('animated');

    setTimeout(() => {
      let i = 0;
      typingInterval = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i >= text.length) {
          clearInterval(typingInterval);
          typingInterval = null;
        }
      }, TYPING_SPEED);
    }, BAR_ANIM_MS * 0.9);
  }

  // Observe and trigger for each heading
  headings.forEach(h => {
    const el = document.getElementById(h.elementId);
    const section = document.getElementById(h.sectionId);
    if (!el || !section) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.25) {
          animateHeading(el, h.text);
        }
      });
    }, { threshold: [0.25] });

    observer.observe(section);
  });

});
