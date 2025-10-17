(() => {
  const debounce = (fn, delay = 120) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(null, args), delay);
    };
  };

  const initHeader = () => {
    const header = document.querySelector('[data-auto-hide="header"]');
    if (!header) return;
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      const isScrollingDown = current > lastScrollY && current > header.offsetHeight;
      header.classList.toggle('is-hidden', isScrollingDown);
      if (current < lastScrollY) {
        header.classList.remove('is-hidden');
      }
      lastScrollY = current;
    };
    window.addEventListener('scroll', debounce(onScroll, 50), { passive: true });
  };

  const initBackToTop = () => {
    const button = document.querySelector('[data-back-to-top]');
    if (!button) return;
    const toggleVisibility = () => {
      if (window.scrollY > 320) {
        button.classList.add('is-visible');
      } else {
        button.classList.remove('is-visible');
      }
    };
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();
  };

  const initReveal = () => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
  };

  const init = () => {
    initHeader();
    initBackToTop();
    initReveal();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
