/* ==========================================================================
   Decathlon Kenya — Shared CMS Pages Script (ke-pages.js)
   Optional progressive enhancement; tables & FAQs remain usable without JS.
   ========================================================================== */
(function () {
  function initKePages() {
    // 1. Smooth scrolling for internal #ke- anchor links
    document.querySelectorAll('.ke-page a[href^="#ke-"], .ke-hero a[href^="#ke-"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href').slice(1);
        var target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (history.replaceState) {
            history.replaceState(null, '', '#' + targetId);
          }
        }
      });
    });

    // 2. Sync aria-expanded for mobile table row toggles
    document.querySelectorAll('.ke-rt-check').forEach(function (checkbox) {
      var label = document.querySelector('label[for="' + checkbox.id + '"]');
      if (label) {
        label.setAttribute('role', 'button');
        label.setAttribute('aria-expanded', checkbox.checked ? 'true' : 'false');
        checkbox.addEventListener('change', function () {
          label.setAttribute('aria-expanded', checkbox.checked ? 'true' : 'false');
        });
      }
    });

    // 3. Single-open accordion mode when container has data-single="true"
    document.querySelectorAll('.ke-acc[data-single="true"]').forEach(function (group) {
      var items = group.querySelectorAll('details.ke-acc-item');
      items.forEach(function (item) {
        item.addEventListener('toggle', function () {
          if (item.open) {
            items.forEach(function (other) {
              if (other !== item) other.open = false;
            });
          }
        });
      });
    });

    // 4. Highlight active TOC link on scroll
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.ke-toc-links a[href^="#ke-"]'));
    if (tocLinks.length && 'IntersectionObserver' in window) {
      var linkMap = {};
      tocLinks.forEach(function (a) {
        linkMap[a.getAttribute('href').slice(1)] = a;
      });
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && linkMap[entry.target.id]) {
            tocLinks.forEach(function (l) { l.classList.remove('ke-is-active'); });
            linkMap[entry.target.id].classList.add('ke-is-active');
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

      Object.keys(linkMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKePages);
  } else {
    initKePages();
  }
})();