(()=>{
 const nav=document.querySelector('.numbered-toc');if(!nav)return;
 const links=[...nav.querySelectorAll('a[href]')];
 const target=a=>new URL(a.getAttribute('href'),location.href);
 const file=u=>decodeURI(u.pathname).split('/').filter(Boolean).pop()||'index.html';
 const hash=u=>{try{return decodeURIComponent(u.hash.slice(1));}catch{return u.hash.slice(1);}};
 function update(){
  const url=new URL(location.href), here=links.filter(a=>file(target(a))===file(url));
  const requested=hash(url);
  let exact=requested&&here.find(a=>hash(target(a))===requested);
  if(!exact&&requested){
   for(let el=document.getElementById(requested);el&&!exact;el=el.parentElement){
    const summary=el.matches('details')?el.querySelector(':scope > summary[id]'):null;
    if(summary)exact=here.find(a=>hash(target(a))===summary.id);
    if(!exact&&el.id)exact=here.find(a=>hash(target(a))===el.id);
   }
  }
  const picked=exact||here.find(a=>!target(a).hash);
  for(const a of links){a.removeAttribute('aria-current');a.classList.remove('toc-active-parent');}
  if(!picked)return;
  picked.setAttribute('aria-current',exact?'location':'page');
  for(let el=picked.parentElement;el&&el!==nav;el=el.parentElement){
   if(el.tagName==='DETAILS'){
    el.open=true;
    const parent=el.querySelector(':scope > summary > a');if(parent&&parent!==picked)parent.classList.add('toc-active-parent');
   }
  }
  const rail=nav.closest('aside');
  if(rail&&rail.scrollHeight>rail.clientHeight+1){
   const b=rail.getBoundingClientRect(), l=picked.getBoundingClientRect();
   if(l.top<b.top+10)rail.scrollTop-=b.top+10-l.top;
   else if(l.bottom>b.bottom-10)rail.scrollTop+=l.bottom-b.bottom+10;
  }
 }
 nav.addEventListener('click',e=>{if(e.target.closest('a[href]'))setTimeout(update,0);});
 addEventListener('hashchange',update);addEventListener('pageshow',update);update();
})();
