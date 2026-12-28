/* Cirralis pages navigation.
   Builds the full pages list under the header logo on every page
   plus every post, from assets/pages-data.js. Add a page in that
   one file plus this list updates everywhere by itself.
   New pages plus posts only need these two lines before </body>,
   with the path adjusted for folder depth:
   <script src="../assets/pages-data.js"></script>
   <script src="../assets/pages-nav.js"></script> */
(function () {
  var pages = window.CIRRALIS_PAGES || [];
  if (!pages.length) return;
  /* Work out depth below blogs/cirralis/ from this script address. */
  var script = document.currentScript;
  var src = script ? script.getAttribute('src') || '' : '';
  var prefix = src.replace(/assets\/pages-nav\.js.*$/, '');
  var here = location.pathname.replace(/index\.html$/, '');
  var nav = document.createElement('nav');
  nav.className = 'pages-nav';
  nav.setAttribute('aria-label', 'Cirralis pages');
  pages.forEach(function (page) {
    var a = document.createElement('a');
    a.href = prefix + page.path;
    a.textContent = page.title;
    var target = ('/blogs/cirralis/' + page.path).replace(/index\.html$/, '');
    if (here === target || (page.path === 'index.html' && /\/blogs\/cirralis\/?$/.test(here))) {
      a.setAttribute('aria-current', 'page');
      a.className = 'pages-nav-current';
    }
    nav.appendChild(a);
  });
  var header = document.querySelector('header.site') || document.querySelector('header');
  if (!header) {
    /* Posts without a header still get the full homepage header:
       brand, divider, padded pages list. Never a bare nav. */
    header = document.createElement('header');
    header.className = 'site';
    document.body.insertBefore(header, document.body.firstChild);
  }
  if (!header.querySelector('.brand')) {
    var brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = prefix + 'index.html';
    brand.textContent = '\u2726 Cirralis';
    header.insertBefore(brand, header.firstChild);
  }
  /* Replace any hand-written nav so the list never doubles. */
  var old = header.querySelectorAll('nav');
  old.forEach(function (n) { n.remove(); });
  header.appendChild(nav);
})();
