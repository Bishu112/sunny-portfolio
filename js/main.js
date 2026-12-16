function toggleMobileMenu() {
  var menu = document.getElementById('mobileMenu');
  if (!menu) return;
  var isOpen = menu.classList.toggle('open');
  var btn = document.querySelector('.nav-hamburger button');
  if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeMobileMenu() {
  var menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.remove('open');
  var btn = document.querySelector('.nav-hamburger button');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function setCopyrightYear() {
  var el = document.getElementById('copyrightYear');
  if (el) el.textContent = new Date().getFullYear();
}

// Scroll-triggered fade-in animations
(function() {
  var style = document.createElement('style');
  style.textContent =
    '.reveal{opacity:0;transform:translateY(24px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}' +
    '.reveal.visible{opacity:1;transform:translateY(0)}' +
    '.reveal-left{opacity:0;transform:translateX(-30px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}' +
    '.reveal-left.visible{opacity:1;transform:translateX(0)}' +
    '.reveal-right{opacity:0;transform:translateX(30px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}' +
    '.reveal-right.visible{opacity:1;transform:translateX(0)}' +
    '.reveal-scale{opacity:0;transform:scale(0.95);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}' +
    '.reveal-scale.visible{opacity:1;transform:scale(1)}' +
    '.scroll-progress{position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#f59e0b,#d97706);z-index:9999;width:0%;transition:width 0.1s;}' +
    '.back-to-top{position:fixed;bottom:2rem;left:2rem;z-index:1000;width:2.75rem;height:2.75rem;border-radius:50%;background:#1e293b;color:#f59e0b;border:1px solid #334155;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;transform:translateY(20px);transition:all 0.3s;box-shadow:0 4px 12px rgba(0,0,0,0.2);}' +
    '.back-to-top.show{opacity:1;transform:translateY(0)}' +
    '.back-to-top:hover{background:#f59e0b;color:#020617;transform:translateY(-3px);box-shadow:0 8px 24px rgba(245,158,11,0.3)}' +
    '.hover-lift{transition:transform 0.3s cubic-bezier(0.16,1,0.3,1),box-shadow 0.3s cubic-bezier(0.16,1,0.3,1)}' +
    '.hover-lift:hover{transform:translateY(-4px);box-shadow:0 20px 40px -12px rgba(0,0,0,0.15)}' +
    '.hover-glow{transition:box-shadow 0.3s}' +
    '.hover-glow:hover{box-shadow:0 0 24px rgba(245,158,11,0.15)}' +
    'a[href^="tel"]{white-space:nowrap}' +
    '.wa-float{position:fixed;right:1.25rem;bottom:1.25rem;z-index:1001;width:3.25rem;height:3.25rem;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(37,211,102,0.35);transition:transform 0.2s;}' +
    '.wa-float:hover{transform:scale(1.08);}' +
    '.wa-float svg{width:1.6rem;height:1.6rem;}' +
    '@media(prefers-reduced-motion:reduce){.reveal,.reveal-left,.reveal-right,.reveal-scale,.back-to-top,.hover-lift{transition:none!important;opacity:1!important;transform:none!important}}';
  document.head.appendChild(style);

  // Scroll progress bar
  var progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });

  // Back-to-top button
  var backBtn = document.createElement('button');
  backBtn.className = 'back-to-top';
  backBtn.hidden = true;
  backBtn.setAttribute('aria-label', 'Scroll to top');
  backBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
  backBtn.addEventListener('click', function() { window.scrollTo({top:0,behavior:'smooth'}); });
  document.body.appendChild(backBtn);

  window.addEventListener('scroll', function() {
    backBtn.hidden = window.scrollY <= 400;
    backBtn.classList.toggle('show', window.scrollY > 400);
  });

  // Floating WhatsApp button (skip pages that already have floating actions, e.g. contact)
  if (!document.querySelector('.floating-actions')) {
    var waFloat = document.createElement('a');
    waFloat.href = 'https://wa.me/447833903546?text=' + encodeURIComponent('Hi Sunny, I found your portfolio and would like to discuss a project.');
    waFloat.target = '_blank';
    waFloat.rel = 'noopener noreferrer';
    waFloat.className = 'wa-float';
    waFloat.setAttribute('aria-label', 'Chat with Sunny on WhatsApp');
    waFloat.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    document.body.appendChild(waFloat);
  }

  // Intersection Observer for reveal animations
  function addRevealClasses() {
    document.querySelectorAll('section > .container > *:not(.section-header-animated)').forEach(function(el) {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right') && !el.classList.contains('reveal-scale')) {
        if (el.querySelectorAll('img').length > 2 || el.children.length > 3) {
          el.classList.add('reveal');
        } else {
          el.classList.add('reveal');
        }
      }
    });
    document.querySelectorAll('.card, .service-card, .project-card, .info-card, .why-card, .review-card, .stat-card, .analytics-card, .service-block, .profile-card').forEach(function(el) {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right') && !el.classList.contains('reveal-scale')) {
        el.classList.add('reveal');
      }
    });
  }

  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  function observeReveals() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(function(el) {
      observer.observe(el);
    });
  }

  // Observe on load and after DOM changes
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeReveals);
  } else {
    observeReveals();
  }

  // Also observe new elements when DOM changes (for SPA-like admin)
  var domObserver = new MutationObserver(function() {
    observeReveals();
  });
  domObserver.observe(document.body, { childList: true, subtree: true });

  // Page entrance animation
  document.body.classList.add('page-enter');
  setTimeout(function() { document.body.classList.add('page-enter-active'); }, 10);
})();

document.addEventListener('DOMContentLoaded', function () {
  setCopyrightYear();
  var menu = document.getElementById('mobileMenu');
  var button = document.querySelector('.nav-hamburger button');
  if (menu && button) {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'mobileMenu');
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('open')) { closeMobileMenu(); button.focus(); }
    });
  }
});
