// NAV TOGGLE (mobile)
document.addEventListener('click', e => {
  if (e.target.matches('.nav-toggle')) {
    const nav = document.getElementById('main-nav');
    const btn = e.target;
    nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', nav.classList.contains('open'));
  }
});

// SIMPLE CAROUSEL (featured on home)
(function(){
  const track = document.querySelector('.carousel-track');
  if (!track) return;
  const items = track.children;
  let idx = 0;
  function update(){ track.style.transform = `translateX(-${idx*100}%)`; }
  document.getElementById('carouselPrev').addEventListener('click', ()=>{ idx = (idx-1+items.length)%items.length; update(); });
  document.getElementById('carouselNext').addEventListener('click', ()=>{ idx = (idx+1)%items.length; update(); });
  // autoplay
  let auto = setInterval(()=>{ idx=(idx+1)%items.length; update(); }, 4500);
  [document.getElementById('carouselPrev'), document.getElementById('carouselNext')].forEach(b => {
    b.addEventListener('mouseover', ()=>clearInterval(auto));
    b.addEventListener('mouseout', ()=> auto = setInterval(()=>{ idx=(idx+1)%items.length; update(); },4500));
  });
})();

// PORTFOLIO FILTERS (works on index and portfolio pages)
(function(){
  function setupFilters(rootId, gridId){
    const buttons = document.querySelectorAll(rootId + ' .filter-btn');
    const grid = document.querySelector(gridId) || document.querySelector('#portfolioGrid') || document.querySelector('#portfolioGridFull');
    if(!grid) return;
    const items = Array.from(grid.querySelectorAll('.portfolio-item'));
    buttons.forEach(btn => {
      btn.addEventListener('click', ()=> {
        buttons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        items.forEach(it => {
          const cat = it.dataset.category;
          if (f==='all' || cat===f) { it.style.display = ''; it.classList.add('in-view'); }
          else { it.style.display = 'none'; it.classList.remove('in-view'); }
        });
      });
    });
  }
  setupFilters('.portfolio-preview','#portfolioGrid');
  setupFilters('body','#portfolioGridFull');
})();

// LIGHTBOX with prev/next
(function(){
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia') || document.querySelector('.lb-media');
  const lbImg = lbMedia ? lbMedia.querySelector('img') : null;
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose') || document.querySelector('.lb-close');
  const lbPrev = document.getElementById('lbPrev') || document.querySelector('.lb-prev');
  const lbNext = document.getElementById('lbNext') || document.querySelector('.lb-next');

  // gather all portfolio images across page
  const allItems = Array.from(document.querySelectorAll('.portfolio-item'));
  let current = -1;
  function openAt(i){
    if(i<0 || i>=allItems.length) return;
    current = i;
    const img = allItems[i].querySelector('img');
    const title = allItems[i].dataset.title || allItems[i].querySelector('figcaption')?.innerText || '';
    if (lbImg) lbImg.src = img.src;
    if (lbCaption) lbCaption.innerText = title;
    if (lightbox) { lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); }
  }
  function closeLB(){ if (lightbox) { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); } }

  allItems.forEach((el, i) => {
    el.addEventListener('click', ()=> openAt(i));
    el.addEventListener('keyup', e => { if (e.key === 'Enter') openAt(i); });
  });
  if (lbClose) lbClose.addEventListener('click', closeLB);
  if (lbPrev) lbPrev.addEventListener('click', ()=> openAt((current-1+allItems.length)%allItems.length));
  if (lbNext) lbNext.addEventListener('click', ()=> openAt((current+1)%allItems.length));
  // keyboard controls
  document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') lbPrev && lbPrev.click();
    if (e.key === 'ArrowRight') lbNext && lbNext.click();
  });
})();

// ENTRANCE ANIMATIONS: reveal elements when in viewport
(function(){
  const animated = document.querySelectorAll('.animated');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) ent.target.classList.add('in-view');
    });
  }, {threshold: 0.12});
  animated.forEach(a=> io.observe(a));
})();
