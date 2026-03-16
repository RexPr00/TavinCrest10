(() => {
  const body = document.body;
  const lock = () => body.classList.add('lock-scroll');
  const unlock = () => body.classList.remove('lock-scroll');

  const focusTrap = (container, closeFn) => {
    const nodes = container.querySelectorAll('a,button,input,[tabindex]:not([tabindex="-1"])');
    if (!nodes.length) return () => {};
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const onKey = (e) => {
      if (e.key === 'Escape') closeFn();
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    first.focus();
    return () => document.removeEventListener('keydown', onKey);
  };

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const menu = btn.nextElementSibling;
    btn.addEventListener('click', () => menu.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !menu.contains(e.target)) menu.classList.remove('open');
    });
  });

  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-burger]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  let releaseDrawerTrap = null;

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('open');
    unlock();
    if (releaseDrawerTrap) releaseDrawerTrap();
    releaseDrawerTrap = null;
  };

  if (drawer && openBtn && closeBtn) {
    openBtn.addEventListener('click', () => {
      drawer.classList.add('open');
      lock();
      releaseDrawerTrap = focusTrap(drawer.querySelector('.drawer-panel'), closeDrawer);
    });
    closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelector('.drawer-backdrop').addEventListener('click', closeDrawer);
  }

  document.querySelectorAll('.faq-item .faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      document.querySelectorAll('.faq-item').forEach((n) => {
        if (n !== item) n.classList.remove('open');
      });
      item.classList.toggle('open');
    });
  });

  const modal = document.querySelector('[data-modal]');
  const modalOpen = document.querySelectorAll('[data-open-privacy]');
  const modalClose = document.querySelectorAll('[data-close-privacy]');
  let releaseModalTrap = null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    unlock();
    if (releaseModalTrap) releaseModalTrap();
    releaseModalTrap = null;
  };

  if (modal) {
    modalOpen.forEach((btn) => btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
      lock();
      releaseModalTrap = focusTrap(modal.querySelector('.modal-dialog'), closeModal);
    }));
    modalClose.forEach((btn) => btn.addEventListener('click', closeModal));
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  }

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('[data-form-note]');
      if (note) note.textContent = 'After you sign up, you get instant access to the next steps. We may send a short email to confirm your details.';
      form.reset();
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.section').forEach((s) => observer.observe(s));
})();
