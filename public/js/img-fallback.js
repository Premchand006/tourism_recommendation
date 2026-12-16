// Replace images that fail to load (dead or hotlink-protected URLs) with a placeholder.
(function () {
  var PLACEHOLDER = '/images/placeholder.svg';
  function swap(img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = PLACEHOLDER;
  }
  // Capture phase: error events from <img> don't bubble.
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') swap(t);
  }, true);
  // Images that failed before this script ran.
  function sweep() {
    document.querySelectorAll('img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) swap(img);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sweep);
  else sweep();
  window.addEventListener('load', sweep);
})();
