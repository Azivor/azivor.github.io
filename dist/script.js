const links = Array.from(document.querySelectorAll('.nav a'));
const currentPath = location.pathname.replace(/index\.html$/, '') || '/';
for (const link of links) {
  const href = link.getAttribute('href');
  const active = href === '/' ? currentPath === '/' : currentPath.startsWith(href);
  link.classList.toggle('selected', active);
  if (active) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
}

const navToggle = document.querySelector?.('.nav-toggle');
if (navToggle) {
  const menu = document.getElementById(navToggle.getAttribute('aria-controls'));
  const backgroundInert = new Map();
  const menuLinks = () => Array.from(menu?.querySelectorAll('a[href]') || [])
    .filter(link => !link.hidden && !link.inert && link.getAttribute('tabindex') !== '-1');
  const closeMenu = ({desktop = false} = {}) => {
    if (navToggle.getAttribute('aria-expanded') !== 'true') return;
    const focusWasInside = document.activeElement === navToggle || menu?.contains(document.activeElement);
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    menu?.classList.remove('nav-open');
    document.body.classList.remove('menu-open');
    for (const [element, inert] of backgroundInert) element.inert = inert;
    backgroundInert.clear();
    if (desktop) {
      if (focusWasInside) (menu?.querySelector('a[aria-current="page"]') || menuLinks()[0])?.focus({preventScroll: true});
    } else navToggle.focus({preventScroll: true});
  };
  navToggle.addEventListener('click', () => {
    if (navToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      return;
    }
    if (!menu || window.innerWidth > 700) return;
    for (const element of document.querySelectorAll('main, footer, .header .wordmark, .skip-link')) {
      backgroundInert.set(element, element.inert);
      element.inert = true;
    }
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    menu.classList.add('nav-open');
    document.body.classList.add('menu-open');
    (menuLinks()[0] || navToggle).focus({preventScroll: true});
  });
  menu?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (navToggle.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
    } else if (event.key === 'Tab') {
      const focusable = [navToggle, ...menuLinks()];
      const index = focusable.indexOf(document.activeElement);
      const next = index < 0 ? (event.shiftKey ? focusable.length - 1 : 0)
        : (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
      event.preventDefault();
      focusable[next].focus({preventScroll: true});
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) closeMenu({desktop: true});
  });
}

// The header is clear over a hero and gains a solid backing once the page moves.
const topHeader = document.querySelector('.header');
if (topHeader?.classList) {
  const updateHeader = () => topHeader.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', updateHeader, {passive: true});
  updateHeader();
}

(()=>{
 const field=document.getElementById('request'),starters=[...document.querySelectorAll('[data-start]')];
 starters.forEach(button=>button.addEventListener('click',()=>{
  field.value=button.dataset.start;
  starters.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 }));
 document.querySelectorAll('[data-copy]').forEach(button=>{
  const label=button.textContent;let timer;
  button.setAttribute('aria-live','polite');
  button.addEventListener('click',async()=>{
   const source=document.getElementById(button.dataset.copy),text='value' in source?source.value:source.textContent;
   try{await navigator.clipboard.writeText(text);button.textContent='Copied'}
   catch{
    // Clipboard blocked: select the words so they can be copied by hand.
    if(source.select)source.select();else getSelection().selectAllChildren(source);
    button.textContent='Selected, now copy';
   }
   clearTimeout(timer);timer=setTimeout(()=>{button.textContent=label},2200);
  });
 });
})();
