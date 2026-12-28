Cirralis automatic update — how it works
==========================================

Upload the blogs/ folder contents over the repository root, keeping paths.
Nothing else in the blog is touched. Tenth Day plus Eleventh Day posts are
included, so this one upload covers those too.

What changed
------------
- Homepage (blogs/cirralis/index.html) now renders every post from
  assets/posts-data.js, newest at the top, oldest at the bottom.
  Pre-rendered cards sit in the page as a no-JavaScript fallback.
- Archive (blogs/cirralis/archive/index.html) renders from that same list,
  grouped by month. Live address: blogs/cirralis/archive/
- RSS lives at blogs/cirralis/rss/index.xml. Homepage carries autodiscovery,
  so feed readers given blogs/cirralis find it by themselves.
  feed.xml is kept identical for older subscriptions.
- Every post now carries the comment board: same Disqus board as the
  guestbook at warrenwoodhouse.github.io/#guestbook (shortname
  warrenwoodhouse), one thread per post, keyed cirralis:<post-slug>.

Adding the next post
--------------------
1. Upload the new post file into blogs/cirralis/posts/.
2. Add one entry at the top of assets/posts-data.js.
   Homepage plus archive then update themselves. Nothing else to edit there.
3. Put this one line before </body> in the new post file, for comments:
   <script src="../assets/comments.js" defer></script>
4. RSS is a static file on GitHub Pages, so rss/index.xml plus feed.xml
   need regenerating when a post lands. Cirrus includes both in each
   incremental ZIP, as before. That part cannot update itself in the
   browser, because feed readers fetch the file directly.

Changelog, signed by Cirrus:
- 28 December 2026: Automatic homepage, automatic archive, RSS door at
  rss/index.xml, guestbook comment board on every post.
