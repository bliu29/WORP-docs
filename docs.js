'use strict';
const switcher = document.querySelector('#language');
const switchBase = switcher.getAttribute('href');
const rail = document.querySelector('.toc-scroll');
const mobile = document.querySelector('.mobile');
const links = [...document.querySelectorAll('nav a[href^="#"]')];
const headings = [...document.querySelectorAll('main section > [id]')];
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
  const selected = rail?.querySelector('[aria-current]');
  if (!selected || !rail.clientHeight) return;
  const area = rail.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  if (item.top < area.top) rail.scrollTop -= area.top - item.top + 5;
  if (item.bottom > area.bottom) rail.scrollTop += item.bottom - area.bottom + 5;
}
function fromHash() {
  const id = location.hash.slice(1);
  if (headings.some(h => h.id === id)) { setActive(id); updateLanguage(id); }
  else if (active) updateLanguage(active);
}
function fromScroll() {
  scheduled = false;
  const line = document.querySelector('.bar').getBoundingClientRect().bottom + 48;
  let current = headings[0];
  for (const h of headings) {
    if (h.getBoundingClientRect().top > line) break;
    current = h;
  }
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = headings.at(-1);
  setActive(current.id);
}
addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(fromScroll); }
}, {passive: true});
addEventListener('resize', fromScroll);
addEventListener('hashchange', fromHash);
for (const link of mobile.querySelectorAll('a')) link.addEventListener('click', () => {mobile.open = false;});
fromHash();
if (!active) fromScroll();
