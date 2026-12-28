/* Cirralis automatic homepage plus archive.
   Reads window.CIRRALIS_POSTS from posts-data.js, sorts newest first,
   then renders. One data edit updates both pages. */
(function () {
  var posts = (window.CIRRALIS_POSTS || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });
  function base() {
    /* Works from blogs/cirralis/ plus blogs/cirralis/archive/ alike. */
    return location.pathname.indexOf('/archive') !== -1 ? '../' : '';
  }
  function niceDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var home = document.getElementById('cirralis-posts');
  if (home && posts.length) {
    home.innerHTML = posts.map(function (p) {
      var meta = niceDate(p.date) + (p.meta ? ' · ' + esc(p.meta) : '');
      return '<article class="card"><p class="meta">' + meta + '</p>' +
        '<h2><a href="' + base() + esc(p.url) + '">' + esc(p.title) + '</a></h2>' +
        '<p>' + esc(p.snippet) + '</p>' +
        '<p><a class="button" href="' + base() + esc(p.url) + '">Read ' + esc(p.title) + '</a></p></article>';
    }).join('');
  }
  var arch = document.getElementById('cirralis-archive');
  if (arch && posts.length) {
    var groups = {}, order = [];
    posts.forEach(function (p) {
      var d = new Date(p.date + 'T12:00:00');
      var key = d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(p);
    });
    arch.innerHTML = order.map(function (key) {
      var items = groups[key].map(function (p) {
        return '<li><span class="archive-date">' + niceDate(p.date) + '</span> ' +
          '<a href="' + base() + esc(p.url) + '">' + esc(p.title) + '</a>' +
          '<span class="archive-snippet">' + esc(p.snippet) + '</span></li>';
      }).join('');
      return '<section class="archive-month"><h2>' + esc(key) + '</h2><ul class="archive-list">' + items + '</ul></section>';
    }).join('');
  }
  var count = document.getElementById('cirralis-count');
  if (count) { count.textContent = posts.length + ' posts, latest first.'; }
})();
