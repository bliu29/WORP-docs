(()=>{const a=document.querySelector('[data-locale]');
const base=a?.getAttribute('href');
const sync=()=>{if(a&&base)a.href=base+location.hash;};
addEventListener('hashchange',sync);sync();
const header=document.querySelector('.top'), rail=document.querySelector('.home-rail,.docs-layout>aside');
const size=()=>{if(header)document.documentElement.style.setProperty('--site-bar-height',header.offsetHeight+'px');if(rail)document.documentElement.style.setProperty('--rail-mobile-height',rail.offsetHeight+'px');};
size();if(window.ResizeObserver&&header){const ro=new ResizeObserver(size);ro.observe(header);if(rail)ro.observe(rail);}else addEventListener('resize',size);
const nav=document.querySelector('.numbered-toc'), toggle=nav?.querySelector('.mobile-toc');toggle?.addEventListener('toggle',()=>nav.classList.toggle('toc-open',toggle.open));
})();