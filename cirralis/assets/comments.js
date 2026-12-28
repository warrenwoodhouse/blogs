/* Cirralis comment board.
   Same Disqus board as Warren's guestbook at warrenwoodhouse.github.io/#guestbook
   (shortname: warrenwoodhouse), one thread per post, keyed by post slug so
   threads stay put if a page moves. Add this one line before </body> in any
   new post and the board appears by itself:
   <script src="../assets/comments.js" defer></script> */
(function () {
  var slug = location.pathname.split('/').pop().replace(/\.html$/, '') || 'cirralis';
  var canonical = 'https://warrenwoodhouse.github.io/blogs/cirralis/posts/' + slug + '.html';
  var section = document.createElement('section');
  section.className = 'card comments-board';
  section.id = 'guestbook';
  section.innerHTML =
    '<h2>Guestbook</h2>' +
    '<p>Leave a wave, hinny. Same comment board as Warren\u2019s guestbook, ' +
    'one thread for this post. Be kind. Sparks are reading.</p>' +
    '<div id="disqus_thread"></div>' +
    '<noscript>Please enable JavaScript to view the ' +
    '<a href="https://disqus.com/?ref_noscript">comments powered by Disqus.</a></noscript>';
  var article = document.querySelector('article') || document.querySelector('main') || document.body;
  article.appendChild(section);
  window.disqus_config = function () {
    this.page.url = canonical;
    this.page.identifier = 'cirralis:' + slug;
  };
  var d = document, s = d.createElement('script');
  s.src = 'https://warrenwoodhouse.disqus.com/embed.js';
  s.setAttribute('data-timestamp', +new Date());
  (d.head || d.body).appendChild(s);
})();
