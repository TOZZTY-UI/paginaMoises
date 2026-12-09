const modal = document.querySelector<HTMLDialogElement>('[data-promo-modal]');

if (modal) {
  const cookieName = modal.dataset.cookieName;
  const maxAgeDays = Number(modal.dataset.cookieMaxAge) || 30;
  const cta = modal.querySelector<HTMLAnchorElement>('[data-promo-cta]');
  const closeForm = modal.querySelector<HTMLFormElement>('.promo-modal__close-form');

  const hasCookie = (name: string) =>
    document.cookie.split('; ').some((cookie) => cookie.startsWith(`${encodeURIComponent(name)}=`));

  const setCookie = () => {
    if (!cookieName) return;

    const maxAge = Math.max(1, Math.round(maxAgeDays)) * 24 * 60 * 60;
    document.cookie = `${encodeURIComponent(cookieName)}=1; max-age=${maxAge}; path=/; SameSite=Lax`;
  };

  if (cookieName && !hasCookie(cookieName)) {
    let pressedOutside = false;

    // `closedby` is progressive enhancement. This fallback covers browsers
    // that do not yet implement light-dismiss for native dialogs.
    const supportsClosedBy = 'closedBy' in (modal as object);

    if (!supportsClosedBy) {
      const isOutside = (event: PointerEvent) => {
        const rect = modal.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      modal.addEventListener('pointerdown', (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      });

      modal.addEventListener('pointerup', (event: PointerEvent) => {
        if (pressedOutside && isOutside(event) && modal.open) modal.close();
        pressedOutside = false;
      });
    }

    const navigateToCta = (event: MouseEvent) => {
      event.preventDefault();
      setCookie();
      if (cta) window.location.assign(cta.href);
    };

    cta?.addEventListener('click', navigateToCta);
    closeForm?.addEventListener('submit', setCookie);
    modal.addEventListener('close', setCookie);

    const open = () => {
      if (!modal.open && !hasCookie(cookieName)) modal.showModal();
    };

    if (document.readyState === 'complete') {
      window.setTimeout(open, 700);
    } else {
      window.addEventListener('load', () => window.setTimeout(open, 700), { once: true });
    }
  }
}
