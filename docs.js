'use strict';
const switcher = document.querySelector('#language');
const switchBase = switcher.getAttribute('href');
const rail = document.querySelector('.side');
const mobile = document.querySelector('.mobile');
const links = [...document.querySelectorAll('nav a[href^="#"]')];
const headings = [...document.querySelectorAll('main section > [id], main section h3[id]')];
let active, scheduled = false;

function updateLanguage(id) {
  const anchored = headings.find(h => '#' + h.id === location.hash);
  switcher.setAttribute('href', switchBase + '#' + (anchored?.id || id));
}

function setActive(id) {
  if (id === active) return;
  active = id;
  updateLanguage(id);
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  const selected = rail?.querySelector('[aria-current="location"]');
  if (!selected || !rail.clientHeight) return;
  const area = rail.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  if (item.top < area.top + 16) rail.scrollTop -= area.top + 16 - item.top;
  if (item.bottom > area.bottom - 16) rail.scrollTop += item.bottom - area.bottom + 16;
}

function fromHash() {
  const id = location.hash.slice(1);
  if (headings.some(h => h.id === id)) { setActive(id); updateLanguage(id); }
  else if (active) updateLanguage(active);
}

function fromScroll() {
  scheduled = false;
  const line = document.querySelector('.bar').getBoundingClientRect().bottom + 52;
  let current = headings[0];
  for (const h of headings) {
    if (h.getBoundingClientRect().top > line) break;
    current = h;
  }
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = headings.at(-1);
  }
  if (current) setActive(current.id);
}

addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(fromScroll); }
}, { passive: true });
addEventListener('resize', fromScroll);
addEventListener('hashchange', fromHash);
if (mobile) {
  for (const link of mobile.querySelectorAll('a')) {
    link.addEventListener('click', () => { mobile.open = false; });
  }
}
fromHash();
if (!active) fromScroll();
