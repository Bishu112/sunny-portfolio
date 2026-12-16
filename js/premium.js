(function(){
  // main.js already supplies these controls on most pages; reuse them to avoid duplicates.
  var bars=document.querySelectorAll('.scroll-progress, #p-progress');
  var bar=bars[0];
  if(!bar){bar=document.createElement('div');bar.id='p-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar)}
  bars.forEach(function(el){if(el!==bar)el.remove()});
  var tops=document.querySelectorAll('.back-to-top, #p-top, #btn-back-to-top');
  var top=tops[0];
  if(!top){top=document.createElement('button');top.id='p-top';top.setAttribute('aria-label','Back to top');top.innerHTML='&#8593;';
    top.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(top)}
  tops.forEach(function(el){if(el!==top)el.remove()});
  var year=document.getElementById('copyrightYear');if(year)year.textContent=new Date().getFullYear();
  function onScroll(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?h.scrollTop/max*100:0)+'%';top.classList.toggle('show',h.scrollTop>600)}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});onScroll();
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.service-card,.project-card,.fw-card,.timeline-card,.skill-card,.why-card,.value-card,.mv-card,.certification-card,.process-step,.info-card,.faq-item,.counter-card,.cta-card,.cta-band').forEach(function(el,i){
    if(el.hasAttribute('data-aos'))return;el.classList.add('p-reveal');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
})();
