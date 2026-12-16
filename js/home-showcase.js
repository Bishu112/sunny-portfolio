/* Read only the local CMS records; never fall back to sample projects or reviews. */
(function () {
  'use strict';
  function records(key) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
  }
  function node(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = String(text);
    return el;
  }
  function safeImage(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    value = value.trim();
    if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(value)) return value;
    try {
      var url = new URL(value, document.baseURI);
      if (url.protocol === 'http:' || url.protocol === 'https:' || (url.protocol === 'file:' && !/^[a-z][a-z0-9+.-]*:/i.test(value))) return url.href;
    } catch (error) { /* invalid URL */ }
    return '';
  }
  function safeLink(value) {
    try {
      var url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch (error) { return ''; }
  }
  function approved(review) {
    return review.approved !== false && (review.approved === true || String(review.status || '').toLowerCase() === 'approved');
  }
  function renderProjects() {
    var target = document.getElementById('home-projects');
    if (!target) return;
    var defaults = [
      { title: "Kitchen fire suppression system", category: "Fire Safety", desc: "Installation and setup of a kitchen fire suppression system for safer commercial kitchen operation.", image: "images/projects/kitchen-fire-suppression-1.jpg" },
      { title: "Fire alarm installation", category: "Fire Safety", desc: "Professional fire alarm installation with careful wiring, device placement, and safety-focused setup.", image: "images/projects/fire-alarm-installation-1.jpg" },
      { title: "Full Residential Property Renovation", category: "Renovation & Building", desc: "Complete interior refurbishment, structural carpentry, electrical rewiring, and modern plumbing installation.", image: "images/projects/project-1.jpg" },
      { title: "Commercial Fire Alarm & Lighting Upgrade", category: "Electrical & Fire Safety", desc: "Fire alarm systems, emergency lighting, and socket distribution with compliance-focused installation.", image: "images/projects/fire-alarm-installation-2.jpg" },
      { title: "Bespoke Joinery & Kitchen Refurbishment", category: "Carpentry & Interior", desc: "Custom cabinetry, bespoke wooden kitchen fittings, hardwood flooring integration, and plumbing connections.", image: "images/services/service-6.jpg" }
    ];
    var projects = records('sunny_cms_projects').filter(function (p) { return p && typeof p === 'object' && p.active !== false && typeof p.title === 'string' && p.title.trim(); });
    if (!projects.length) projects = defaults;
    target.replaceChildren();
    projects.slice(0, 6).forEach(function (p) {
      var card = node('article', 'showcase-card');
      var src = safeImage(p.image);
      if (src) {
        var image = node('img', 'showcase-image');
        image.src = src; image.alt = p.title; image.loading = 'lazy';
        image.addEventListener('error', function () { image.remove(); });
        card.appendChild(image);
      }
      var body = node('div', 'showcase-body');
      var category = { 'before-after': 'Before & After', commercial: 'Commercial', residential: 'Residential' }[p.category] || p.category;
      if (category) body.appendChild(node('span', 'showcase-meta', category));
      body.appendChild(node('h3', '', p.title));
      if (p.desc || p.description) body.appendChild(node('p', '', p.desc || p.description));
      var link = safeLink(p.url);
      if (link) {
        var anchor = node('a', 'showcase-card-link', 'View project');
        anchor.href = link; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
        body.appendChild(anchor);
      }
      card.appendChild(body); target.appendChild(card);
    });
  }
  function renderReviews() {
    var target = document.getElementById('home-reviews');
    if (!target) return;
    var reviews = records('sunny_reviews').filter(function (r) { return r && typeof r === 'object' && approved(r) && typeof r.text === 'string' && r.text.trim(); });
    if (!reviews.length) return;
    target.replaceChildren();
    reviews.slice().reverse().slice(0, 6).forEach(function (r) {
      var card = node('article', 'showcase-card');
      var body = node('div', 'showcase-body');
      var rating = Number(r.rating);
      if (Number.isInteger(rating) && rating >= 1 && rating <= 5) {
        var stars = node('div', 'showcase-stars', '★'.repeat(rating) + '☆'.repeat(5 - rating));
        stars.setAttribute('aria-label', rating + ' out of 5 stars'); body.appendChild(stars);
      }
      body.appendChild(node('p', 'showcase-review-text', r.text));
      if (r.name) body.appendChild(node('div', 'showcase-author', r.name));
      if (r.service) body.appendChild(node('div', 'showcase-meta', r.service));
      card.appendChild(body); target.appendChild(card);
    });
  }
  renderProjects(); renderReviews();
})();
