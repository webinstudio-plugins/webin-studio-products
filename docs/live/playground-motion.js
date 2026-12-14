// Native fragment navigation and the app controllers work independently of GSAP.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => reduced.matches ? undefined : window.gsap;
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', event => {
  const open = !navigation.classList.contains('open');
  toggleMenu(open);
  if (open && event.detail === 0) navigation.querySelector('a').focus();
});
document.addEventListener('focusin', event => {
  if (event.target !== menu && !navigation.contains(event.target)) toggleMenu(false);
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
window.matchMedia('(max-width: 1140px)').addEventListener('change', () => toggleMenu(false));

const bar = document.querySelector('.jump-bar .container');
if (bar) {
  const links = [...bar.querySelectorAll('a[href^="#"]')];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  let current;
  let pending = false;

  // CSS handles smooth scrolling and sticky offsets, including deep links and Back.
  function updatePanel() {
    pending = false;
    const edge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 5;
    let active = links[0];
    targets.forEach((panel, i) => {
      if (panel && panel.getBoundingClientRect().top <= edge) active = links[i];
    });
    if (active === current) return;
    current?.removeAttribute('aria-current');
    current = active;
    current.setAttribute('aria-current', 'location');

    // Scroll only the pill rail, never the page or a result table.
    const bounds = bar.getBoundingClientRect();
    const pill = current.getBoundingClientRect();
    if (pill.left < bounds.left || pill.right > bounds.right) {
      bar.scrollBy({
        left: pill.left - bounds.left - (bounds.width - pill.width) / 2,
        behavior: reduced.matches ? 'instant' : 'smooth'
      });
    }
  }

  function scheduleUpdate() {
    if (!pending) requestAnimationFrame(updatePanel);
    pending = true;
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updatePanel();

  // Feeds, trial results and raw JSON drawers can change the panel positions.
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      scheduleUpdate();
      if (motion()) window.ScrollTrigger?.refresh();
    }).observe(document.querySelector('main'));
  }
}

for (const tabs of document.querySelectorAll('.code-tabs')) {
  const buttons = [...tabs.querySelectorAll('.code-tab')];
  const panel = tabs.closest('.panel').querySelector('.code-panel');
  function syncFocus(tab) {
    for (const button of buttons) button.tabIndex = button === tab ? 0 : -1;
    panel.setAttribute('aria-labelledby', tab.id);
  }
  syncFocus(tabs.querySelector('[aria-selected="true"]'));
  tabs.addEventListener('keydown', event => {
    const i = buttons.indexOf(event.target);
    const next = {
      ArrowLeft: (i + buttons.length - 1) % buttons.length,
      ArrowRight: (i + 1) % buttons.length,
      Home: 0, End: buttons.length - 1
    }[event.key];
    if (i < 0 || !Number.isInteger(next)) return;
    event.preventDefault();
    buttons[next].focus();
    buttons[next].click();
  });
  // The page-specific handler owns aria-selected and the snippet content.
  tabs.addEventListener('click', event => {
    const tab = event.target.closest('.code-tab');
    if (!tab) return;
    syncFocus(tab);
    motion()?.from(tab, { backgroundColor: '#21765e', duration: 0.32,
      ease: 'power3.out', overwrite: 'auto', clearProps: 'backgroundColor' });
    motion()?.from(panel, { y: 4, opacity: 0.75, duration: 0.24,
      ease: 'power3.out', overwrite: 'auto', clearProps: 'transform,opacity' });
  });
}

const gsap = motion();
if (gsap) {
  const reveal = { y: 10, opacity: 0.65, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' };
  gsap.from('.intro > *, .live-status-card, .access, .api-key-drawer', { ...reveal, stagger: 0.05 });
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    for (const panel of document.querySelectorAll('.panel, .upgrade-band')) {
      window.ScrollTrigger.create({
        trigger: panel, start: 'top 95%', once: true,
        onEnter: () => motion()?.from(panel, { ...reveal })
      });
    }
  }
}
