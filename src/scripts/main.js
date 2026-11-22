const nav = document.getElementById('nav') || document.createElement('div');
window.addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', window.scrollY > 40); });

const toggle = document.getElementById('theme-toggle');
const body = document.documentElement; // tema vive em <html data-theme>
toggle.addEventListener('click', ()=>{
  toggle.classList.add('spin');
  setTimeout(()=>{
    const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', next);
    try{ localStorage.setItem('theme', next); }catch(e){}
    toggle.classList.remove('spin');
  }, 175);
});
/* SCROLL REVEAL */
const revealEls = document.querySelectorAll('.reveal, .reveal-scale, .reveal-blur, .reveal-clip');
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
revealEls.forEach(el=> revealObserver.observe(el));

/* PARALLAX — hero photos + roadmap ghost numbers */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heroPhotos = document.querySelector('.hero-photos');
  const hero = document.getElementById('home');
  const years = Array.from(document.querySelectorAll('.tl-year'));
  if(!hero && !years.length) return;

  let ticking = false;
  function update(){
    if(hero && heroPhotos){
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      heroPhotos.style.transform = 'translateY(' + (progress * -50) + 'px)';
    }
    const vh = window.innerHeight;
    years.forEach(el=>{
      const card = el.closest('.tl-card');
      if(!card) return;
      const r = card.getBoundingClientRect();
      const offset = (r.top + r.height / 2) - vh / 2;
      const shift = Math.max(-28, Math.min(28, offset * -0.06));
      el.style.setProperty('--parallax', shift + 'px');
    });
    ticking = false;
  }
  window.addEventListener('scroll', ()=>{ if(!ticking){ ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* TIMELINE ACTIVE DOT */
const tlItems = document.querySelectorAll('.tl-item');
const tlObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    const dot = entry.target.querySelector('.tl-dot');
    dot.classList.toggle('active', entry.isIntersecting);
  });
}, { threshold: 0.5 });
tlItems.forEach(el=> tlObserver.observe(el));

/* PROJECT GALLERY — sticky scroll-driven horizontal pan */
(function(){
  const track = document.getElementById('projects-track');
  const viewport = document.getElementById('projects-viewport');
  const gallery = document.getElementById('project-gallery');
  const fill = document.getElementById('gallery-fill');
  const fadeLeft = viewport?.querySelector('.projects-viewport-fade.left');
  const fadeRight = viewport?.querySelector('.projects-viewport-fade.right');
  if(!track || !viewport || !gallery) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pinned = false;
  let maxTranslate = 0;
  let ticking = false;

  function updateFades(atStart, atEnd){
    if(fadeLeft) fadeLeft.classList.toggle('is-visible', !atStart);
    if(fadeRight) fadeRight.classList.toggle('is-visible', !atEnd);
  }

  function measure(){
    if(!pinned) return;
    maxTranslate = Math.max(0, gallery.scrollWidth - viewport.clientWidth);
    track.style.height = (window.innerHeight + maxTranslate) + 'px';
  }

  function resetPinnedStyles(){
    track.style.height = '';
    gallery.style.transform = '';
    if(fill) fill.style.width = '0%';
    updateFades(true, false);
  }

  function setPinned(on){
    if(on === pinned) return;
    pinned = on;
    track.classList.toggle('pinned', pinned);
    if(pinned){ viewport.scrollLeft = 0; measure(); update(); }
    else { resetPinnedStyles(); }
  }

  function update(){
    if(!pinned) { ticking = false; return; }
    const scrollable = track.offsetHeight - window.innerHeight;
    const rect = track.getBoundingClientRect();
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
    gallery.style.transform = 'translateX(' + (-progress * maxTranslate) + 'px)';
    if(fill) fill.style.width = (progress * 100) + '%';
    updateFades(progress <= 0.001, progress >= 0.999);
    ticking = false;
  }

  function onScroll(){
    if(!pinned || ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  function onNativeScroll(){
    if(pinned) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    updateFades(viewport.scrollLeft <= 1, viewport.scrollLeft >= maxScroll - 1);
  }

  function evaluateMode(){
    const shouldPin = !reduceMotion && window.innerWidth > 860 && gallery.scrollWidth > viewport.clientWidth + 40;
    setPinned(shouldPin);
    measure();
    update();
    if(!pinned) onNativeScroll();
  }

  gallery.addEventListener('focusin', (e)=>{
    if(!pinned) return;
    const card = e.target.closest('.project-card');
    if(!card) return;
    const r = card.getBoundingClientRect();
    if(r.left >= 0 && r.right <= window.innerWidth) return;
    const translate = Math.min(maxTranslate, Math.max(0, card.offsetLeft - window.innerWidth * 0.08));
    const scrollable = track.offsetHeight - window.innerHeight;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: trackTop + (maxTranslate ? translate / maxTranslate : 0) * scrollable, behavior: 'auto' });
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  viewport.addEventListener('scroll', onNativeScroll, { passive: true });
  window.addEventListener('resize', evaluateMode);
  window.addEventListener('load', evaluateMode);
  updateFades(true, false);
  evaluateMode();
})();

/* CONSTELLATION GRID (hero background) */
(function(){
  const canvas = document.getElementById('constellation');
  const hero = document.getElementById('home');
  if(!canvas || !hero) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 860px)').matches;
  if(reduceMotion || isMobile) return;

  const ctx = canvas.getContext('2d');
  if(!ctx) return;

  let width = 0, height = 0, nodes = [], animationFrameId;
  const mouse = { x:-1000, y:-1000, radius:200 };

  function inkRGB(){
    return body.getAttribute('data-theme') === 'light' ? '10,10,10' : '250,250,250';
  }

  function resize(){
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
  }

  function initNodes(){
    nodes = [];
    const spacing = 68;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    for(let i=0;i<cols;i++){
      for(let j=0;j<rows;j++){
        const x = i * spacing, y = j * spacing;
        nodes.push({ x, y, vx:0, vy:0, baseX:x, baseY:y, radius: Math.random()*1.1+1, pulse: Math.random()*Math.PI*2 });
      }
    }
  }

  window.addEventListener('mousemove', (e)=>{
    const rect = hero.getBoundingClientRect();
    if(e.clientY >= rect.top && e.clientY <= rect.bottom){
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    } else {
      mouse.x = -1000; mouse.y = -1000;
    }
  });
  window.addEventListener('mouseleave', ()=>{ mouse.x=-1000; mouse.y=-1000; });
  window.addEventListener('resize', resize);
  resize();

  let lastTime = performance.now();
  const SPRING_K = 18, DAMPING = 0.82, MAX_CONN = 78, MAX_CONN_SQ = MAX_CONN*MAX_CONN;

  function render(now){
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    ctx.clearRect(0, 0, width, height);
    const rgb = inkRGB();

    for(let i=0;i<nodes.length;i++){
      const n = nodes[i];
      n.pulse += dt * 3;
      const dx = mouse.x - n.x, dy = mouse.y - n.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < mouse.radius && dist > 0){
        const power = 1 - dist / mouse.radius;
        const force = power * 900;
        const angle = Math.atan2(dy, dx);
        n.vx -= Math.cos(angle) * force * dt;
        n.vy -= Math.sin(angle) * force * dt;
      }
      n.vx += (n.baseX - n.x) * SPRING_K * dt;
      n.vy += (n.baseY - n.y) * SPRING_K * dt;
      n.vx *= DAMPING; n.vy *= DAMPING;
      n.x += n.vx * dt * 60;
      n.y += n.vy * dt * 60;
    }

    for(let i=0;i<nodes.length;i++){
      const n = nodes[i];
      for(let j=i+1;j<nodes.length;j++){
        const n2 = nodes[j];
        const ndx = n.x-n2.x, ndy = n.y-n2.y;
        const distSq = ndx*ndx + ndy*ndy;
        if(distSq < MAX_CONN_SQ){
          const alpha = (1 - Math.sqrt(distSq)/MAX_CONN) * 0.14;
          ctx.strokeStyle = `rgba(${rgb},${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
        }
      }
    }

    for(let i=0;i<nodes.length;i++){
      const n = nodes[i];
      const dx = mouse.x-n.x, dy = mouse.y-n.y;
      const isNear = Math.sqrt(dx*dx+dy*dy) < mouse.radius;
      const baseAlpha = isNear ? 0.8 : 0.22 + Math.sin(n.pulse)*0.08;
      const r = isNear ? n.radius*1.9 : n.radius + Math.sin(n.pulse)*0.25;
      ctx.fillStyle = `rgba(${rgb},${baseAlpha})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(0.5, r), 0, Math.PI*2);
      ctx.fill();
    }

    animationFrameId = requestAnimationFrame(render);
  }
  let running = true;
  function start(){ if(running && !animationFrameId) { lastTime = performance.now(); animationFrameId = requestAnimationFrame(render); } }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([e])=>{ running = e.isIntersecting; if(running) start(); else { cancelAnimationFrame(animationFrameId); animationFrameId = 0; } }).observe(hero);
  }
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden){ cancelAnimationFrame(animationFrameId); animationFrameId = 0; } else start(); });
  animationFrameId = requestAnimationFrame(render);
})();

/* PROJECT DETAIL MODAL — dados vêm do JSON embutido na página (já no idioma certo) */
(function(){
  const dataEl = document.getElementById('projects-data');
  const overlay = document.getElementById('project-modal');
  if(!dataEl || !overlay) return;
  const projects = JSON.parse(dataEl.textContent);

  const closeBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalIntro = document.getElementById('modal-intro');
  const modalPoints = document.getElementById('modal-points');
  const modalTags = document.getElementById('modal-tags');
  const modalMedia = document.querySelector('.modal-media');
  const modalRepo = document.getElementById('modal-repo');
  const modalPage = document.getElementById('modal-page');

  let lastFocused = null;
  const esc = (s)=> s.replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function openModal(key, trigger){
    const p = projects[key];
    if(!p) return;
    lastFocused = trigger;
    modalMedia.classList.toggle('modal-media--placeholder', !p.image);
    modalImg.hidden = !p.image;
    if(p.image){ modalImg.src = p.image; modalImg.alt = p.name + ' — ' + p.subtitle; }
    modalTitle.textContent = p.name;
    modalSubtitle.textContent = p.subtitle;
    modalIntro.textContent = p.intro;
    modalPoints.innerHTML = p.points.map(pt => `<li>${esc(pt)}</li>`).join('');
    modalTags.innerHTML = p.tags.map(tag => `<span>${esc(tag)}</span>`).join('');
    modalPage.href = p.path;
    if(p.repo){ modalRepo.href = p.repo; modalRepo.hidden = false; } else { modalRepo.hidden = true; }
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(()=> overlay.classList.add('is-open'));
    closeBtn.focus();
  }

  function closeModal(){
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(()=>{ overlay.hidden = true; }, 500);
    if(lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('.project-card[data-project]').forEach(card=>{
    const btn = card.querySelector('.card-open');
    card.addEventListener('click', ()=> openModal(card.getAttribute('data-project'), btn));
  });
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closeModal(); });

  document.addEventListener('keydown', (e)=>{
    if(overlay.hidden) return;
    if(e.key === 'Escape'){ closeModal(); return; }
    if(e.key === 'Tab'){
      const focusable = overlay.querySelectorAll('a[href]:not([hidden]), button');
      if(!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length-1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
})();

/* Pausa animações caras quando fora da viewport (marquees, fotos do hero) */
(function(){
  const targets = document.querySelectorAll('.marquee, .photo-track');
  if(!targets.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=> e.target.style.animationPlayState = e.isIntersecting ? 'running' : 'paused');
  });
  targets.forEach(t=> io.observe(t));
})();

/* aria-current na navegação conforme a seção visível */
(function(){
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if(!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map(links.map(a=>[a.getAttribute('href').slice(1), a]));
  const langLink = document.getElementById('lang-toggle');
  const langBase = langLink && /^\/(en\/)?$/.test(langLink.getAttribute('href')) ? langLink.getAttribute('href') : null;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      links.forEach(a=> a.removeAttribute('aria-current'));
      if(langLink && langBase) langLink.setAttribute('href', langBase + '#' + e.target.id);
      const a = map.get(e.target.id); if(a) a.setAttribute('aria-current','true');
    });
  }, { rootMargin:'-45% 0px -50% 0px' });
  map.forEach((_, id)=>{ const el = document.getElementById(id); if(el) io.observe(el); });
})();

/* Menu mobile */
(function(){
  const btn = document.getElementById('menu-btn');
  const navEl = document.getElementById('nav');
  const list = document.getElementById('nav-links');
  if(!btn || !navEl || !list) return;
  const set = (open)=>{
    navEl.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', ()=> set(!navEl.classList.contains('menu-open')));
  list.addEventListener('click', (e)=>{ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && navEl.classList.contains('menu-open')){ set(false); btn.focus(); } });
  window.matchMedia('(min-width: 1025px)').addEventListener('change', (e)=>{ if(e.matches) set(false); });
})();
