// Phones and narrow windows: a tap on a top-level menu opens its list below the nav bar instead of following the link.
// The breakpoint matches the phone section of style.css. Desktop hover menus are untouched.
(() => {
  const phone = matchMedia('(hover: none), (max-width: 860px)');
  const menus = [...document.querySelectorAll('.site-nav > .nav-menu')];
  const setOpen = (menu, open) => {
    menu.classList.toggle('open', open);
    menu.querySelector(':scope > a').setAttribute('aria-expanded', String(open));
  };
  const closeAll = () => menus.forEach(menu => setOpen(menu, false));
  for (const menu of menus) {
    menu.querySelector(':scope > a').addEventListener('click', event => {
      if (!phone.matches) return;
      event.preventDefault();
      const open = !menu.classList.contains('open');
      closeAll();
      setOpen(menu, open);
    });
  }
  document.addEventListener('click', event => { if (!event.target.closest('.site-nav > .nav-menu')) closeAll(); });
  phone.addEventListener('change', closeAll);
})();
