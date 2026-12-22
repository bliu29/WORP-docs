(()=>{
 const a=document.querySelector('[data-locale]'),base=a?.getAttribute('href');
 const sync=()=>{if(a&&base)a.href=base+location.hash;};
 addEventListener('hashchange',sync);sync();
 const root=document.documentElement,header=document.querySelector('.top'),rail=document.querySelector('.home-rail,.docs-layout>aside');
 const nav=document.querySelector('.numbered-toc'),toggle=nav?.querySelector('.mobile-toc');
 const mobile=()=>matchMedia('(max-width:780px)').matches;
 const size=()=>{
  if(header)root.style.setProperty('--site-bar-height',Math.ceil(header.getBoundingClientRect().height)+'px');
  if(rail)root.style.setProperty('--rail-mobile-height',Math.ceil(rail.getBoundingClientRect().height)+'px');
 };
 const closeMobile=()=>{if(mobile()&&toggle){toggle.open=false;nav.classList.remove('toc-open');}size();};
 size();
 if(window.ResizeObserver&&header){const ro=new ResizeObserver(size);ro.observe(header);if(rail)ro.observe(rail);}else addEventListener('resize',size);
 toggle?.addEventListener('toggle',()=>{nav.classList.toggle('toc-open',toggle.open);size();});
 let sequence=0;
 const anchor=()=>{
  let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
  const target=id&&document.getElementById(id);
  if(!target||!target.closest('main'))return;
  const token=++sequence;
  for(let el=target;el&&el!==document.body;el=el.parentElement){if(el.tagName==='DETAILS')el.open=true;}
  closeMobile();
  requestAnimationFrame(()=>{size();requestAnimationFrame(()=>{
   if(token!==sequence)return;
   size();
   const headerBottom=header?.getBoundingClientRect().bottom||0;
   const railBottom=mobile()?(rail?.getBoundingClientRect().bottom||0):0;
   const clearance=Math.max(0,headerBottom,railBottom)+18;
   const top=target.getBoundingClientRect().top;
   window.scrollTo({top:Math.max(0,window.scrollY+top-clearance),left:window.scrollX,behavior:'instant'});
  });});
 };
 nav?.addEventListener('click',e=>{
  const link=e.target.closest('a[href]');if(!link)return;
  const url=new URL(link.href,location.href);
  if(url.origin===location.origin&&url.pathname===location.pathname&&url.hash){
   closeMobile();if(url.hash===location.hash)setTimeout(anchor,0);
  }
 });
 addEventListener('hashchange',anchor);
 let initialUntouched=true;
 for(const event of ['pointerdown','wheel','touchstart','keydown'])addEventListener(event,()=>{initialUntouched=false;},{once:true,passive:true});
 if(location.hash){
  anchor();
  const initial=location.hash;
  const realign=()=>{if(initialUntouched&&location.hash===initial)anchor();};
  if(document.readyState==='complete')realign();else addEventListener('load',realign,{once:true});
  document.fonts?.ready.then(realign);
 }
 const foot=document.querySelector('.site-footer');
 if(foot&&!foot.querySelector('.software-license-link')){
  const license=document.createElement('a');license.className='software-license-link';license.href='about.html#software-license';license.textContent=root.lang.toLowerCase().startsWith('zh')?'软件协议：LGPL 2.0':'Software license: LGPL 2.0';foot.appendChild(license);
 }
})();
