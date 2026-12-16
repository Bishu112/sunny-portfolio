// Client reviews for the clone homepage testimonial slider.
// Shares the 'sunny_reviews' localStorage key with the admin dashboard
// (admin/dashboard.html → Reviews & Ratings), restored from static-site.
(function () {
  var KEY = 'sunny_reviews';

  function getReviews() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function saveReviews(r) { localStorage.setItem(KEY, JSON.stringify(r)); }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function starsHtml(rating) {
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += i <= rating ? '<i class="bi bi-star-fill"></i>' : '<i class="bi bi-star"></i>';
    }
    return out;
  }

  function renderReviews() {
    var inner = document.querySelector('#carouselExampleControls .carousel-inner');
    if (!inner) return;
    var reviews = getReviews();
    if (!reviews.length) return; // keep the built-in placeholder slides
    inner.innerHTML = reviews.slice(0, 6).map(function (r, idx) {
      var dateStr = '';
      if (r.date) {
        var d = new Date(r.date);
        if (!isNaN(d)) dateStr = ' · ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      }
      var meta = escapeHtml(r.service || 'London project') + dateStr;
      return '<div class="carousel-item' + (idx === 0 ? ' active' : '') + '">' +
        '<div class="row justify-content-evenly">' +
          '<div class="col-2 text-center"><i class="bi bi-quote" aria-hidden="true"></i></div>' +
          '<div class="col-10">' +
            '<p class="text-muted"><span class="read-more-text">' + escapeHtml(r.text) + '</span></p>' +
            '<div class="sunny-stars" aria-label="' + r.rating + ' out of 5 stars">' + starsHtml(r.rating) + '</div>' +
            '<h4>' + escapeHtml(r.name) + '</h4>' +
            '<small class="fs-6 text-muted">' + meta + '</small>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  // ---------- Leave a Review modal ----------
  var modal = document.getElementById('rvModal');
  var openBtn = document.getElementById('rvOpenBtn');
  if (!modal || !openBtn) { renderReviews(); return; }

  var closeBtn = document.getElementById('rvClose');
  var formWrap = document.getElementById('rvFormWrap');
  var successBox = document.getElementById('rvSuccess');
  var errorBox = document.getElementById('rvError');
  var selectedRating = 0;

  function setRating(val) {
    selectedRating = val;
    modal.querySelectorAll('.rv-star').forEach(function (b, i) {
      var on = i < val;
      b.classList.toggle('active', on);
      b.querySelector('i').className = on ? 'bi bi-star-fill' : 'bi bi-star';
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function openModal() {
    modal.classList.add('open');
    formWrap.style.display = '';
    successBox.classList.remove('show');
    errorBox.style.display = 'none';
  }
  function closeModal() {
    modal.classList.remove('open');
    document.getElementById('rvName').value = '';
    document.getElementById('rvService').value = '';
    document.getElementById('rvText').value = '';
    setRating(0);
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  document.getElementById('rvSuccessClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  modal.querySelectorAll('.rv-star').forEach(function (b) {
    b.addEventListener('click', function () { setRating(parseInt(b.getAttribute('data-v'), 10)); });
  });

  document.getElementById('rvSubmit').addEventListener('click', function () {
    var name = document.getElementById('rvName').value.trim();
    var text = document.getElementById('rvText').value.trim();
    function fail(msg) { errorBox.textContent = msg; errorBox.style.display = 'block'; }
    errorBox.style.display = 'none';
    if (name.length < 2) return fail('Please enter your name.');
    if (!selectedRating || selectedRating < 1) return fail('Please select a rating.');
    if (text.length < 10) return fail('Please write at least 10 characters.');
    var reviews = getReviews();
    reviews.push({
      name: name,
      rating: selectedRating,
      service: document.getElementById('rvService').value.trim(),
      text: text,
      date: new Date().toISOString().split('T')[0]
    });
    saveReviews(reviews);
    renderReviews();
    formWrap.style.display = 'none';
    successBox.classList.add('show');
  });

  renderReviews();
})();
