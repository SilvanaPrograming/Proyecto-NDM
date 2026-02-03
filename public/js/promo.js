(function(){
  const stage = document.getElementById('promoStage');
  const dotsWrap = document.getElementById('promoDots');
  const progressBar = document.getElementById('promoProgress');
  if(!stage || !dotsWrap) return;
  const slides = Array.from(stage.querySelectorAll('.slide'));
  let index = 0;
  let interval = 6000;
  let timer = null;
  let paused = false;
  let startX = null;

  function setProgress(value){ if(progressBar) progressBar.style.transform = `scaleX(${value})`; }

  function show(i){
    slides.forEach((s,idx)=>{
      s.classList.toggle('active', idx === i);
      s.setAttribute('aria-hidden', idx === i ? 'false' : 'true');
    });
    dotsWrap.querySelectorAll('.dot').forEach((d,idx)=> d.classList.toggle('active', idx === i));
    index = i;
    resetProgress();
  }

  function next(){ show((index+1) % slides.length); }
  function prev(){ show((index-1+slides.length) % slides.length); }

  // build elegant dots with thumbnails
  slides.forEach((s,i)=>{
    const btn = document.createElement('button');
    btn.className = 'dot';
    btn.setAttribute('aria-label', `Ir a la promoción ${i+1}`);
    btn.addEventListener('click', ()=>{ show(i); restart(); });
    const bg = s.style.backgroundImage;
    if(bg){ btn.style.backgroundImage = bg; btn.classList.add('dot-thumb'); }
    dotsWrap.appendChild(btn);
  });

  // arrows
  document.querySelectorAll('.promo-arrow.next, .promo-arrow.prev').forEach(btn=>{
    btn.addEventListener('click', e=>{ e.preventDefault(); if(btn.classList.contains('next')) next(); else prev(); restart(); });
  });

  function tick(){ setProgress(1); if(timer) clearInterval(timer); }

  function resetProgress(){ if(!progressBar) return; setProgress(0); let start = null; if(timer) clearInterval(timer);
    timer = setInterval(()=>{ next(); }, interval);
    // simple CSS-driven animation for progress
    progressBar.style.transition = `transform ${interval}ms linear`;
    requestAnimationFrame(()=> setProgress(1));
  }

  function restart(){ if(timer) clearInterval(timer); paused = false; progressBar && (progressBar.style.transition = 'none'); resetProgress(); }

  [stage, dotsWrap].forEach(el=>{
    el.addEventListener('mouseenter', ()=>{ paused = true; clearInterval(timer); progressBar && (progressBar.style.transition = 'none'); });
    el.addEventListener('mouseleave', ()=>{ paused = false; restart(); });
  });

  stage.addEventListener('keydown', e=>{ if(e.key === 'ArrowRight') { next(); restart(); } if(e.key === 'ArrowLeft') { prev(); restart(); } });

  // touch
  stage.addEventListener('touchstart', e=>{ startX = e.touches[0].clientX; paused = true; clearInterval(timer); progressBar && (progressBar.style.transition = 'none'); });
  stage.addEventListener('touchend', e=>{ if(startX === null) return; const dx = e.changedTouches[0].clientX - startX; if(Math.abs(dx) > 40){ if(dx < 0) next(); else prev(); } startX = null; paused = false; restart(); });

  // init
  show(0); restart();
})();
