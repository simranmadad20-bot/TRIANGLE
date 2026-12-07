export function initMobileMenu(): void {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');

  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  let isOpen = false;

  const setDrawerState = (nextOpen: boolean) => {
    isOpen = nextOpen;
    openBtn.setAttribute('aria-expanded', String(nextOpen));
    drawer.setAttribute('aria-hidden', String(!nextOpen));

    if (nextOpen) {
      drawer.classList.remove('hidden');
      backdrop.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    } else {
      drawer.classList.add('hidden');
      backdrop.classList.add('hidden');
      document.body.style.overflow = '';
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => setDrawerState(true));
  closeBtn.addEventListener('click', () => setDrawerState(false));
  backdrop.addEventListener('click', () => setDrawerState(false));

  drawer.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) setDrawerState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setDrawerState(false);
      return;
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
