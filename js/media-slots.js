/*
 * Media slots renderer — shows the images and YouTube videos listed in js/page-media.js.
 *
 * Admin team: you do NOT need to edit this file. Add, change or remove images and
 * videos in js/page-media.js only. A slot with no image and no video is hidden.
 *
 * Page markup:
 *   <main data-media-page="soil-health-recovery"> ...
 *     <div class="media-slot" data-slot="hero"></div>
 */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Accepts watch, youtu.be, shorts, embed and live links; returns the 11-char video id.
  function youtubeId(url) {
    if (!url) return '';
    var m = String(url).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);
    return m ? m[1] : '';
  }

  function bi(en, ta) {
    if (!en && !ta) return '';
    return '<span class="lang-en">' + esc(en || ta) + '</span><span class="lang-ta">' + esc(ta || en) + '</span>';
  }

  function renderSlot(slot, m) {
    var vid = m ? youtubeId(m.youtube) : '';
    if (!m || (!m.img && !vid)) { slot.remove(); return; }

    var h = '<figure class="media-fig' + (m.fit === 'contain' ? ' media-contain' : '') + '">';
    if (m.img) {
      h += '<img src="' + esc(m.img) + '" alt="' + esc(m.alt_en || m.caption_en || '') + '" loading="lazy" referrerpolicy="no-referrer" />';
    }
    if (m.caption_en || m.caption_ta || m.credit) {
      h += '<figcaption>' + bi(m.caption_en, m.caption_ta);
      if (m.credit) {
        h += ' <small class="media-credit">' +
          (m.credit_url ? '<a href="' + esc(m.credit_url) + '" target="_blank" rel="noopener">' + esc(m.credit) + '</a>' : esc(m.credit)) +
          '</small>';
      }
      h += '</figcaption>';
    }
    if (vid) {
      h += '<button type="button" class="media-video-btn" data-yt="' + vid + '">▶ ' +
        bi(m.video_label_en || 'Watch video', m.video_label_ta || 'வீடியோ பார்க்க') + '</button>';
    }
    h += '</figure>';
    slot.innerHTML = h;

    var img = slot.querySelector('img');
    if (img) {
      img.addEventListener('error', function () {
        // Broken image link: drop the image; drop the whole slot if there is no video either.
        if (vid) { img.remove(); } else { slot.remove(); }
      });
    }
    var btn = slot.querySelector('.media-video-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        var box = document.createElement('div');
        box.className = 'media-video';
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + vid +
          '?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        btn.replaceWith(box);
      });
    }
  }

  function init() {
    var all = window.PAGE_MEDIA || {};
    var roots = document.querySelectorAll('[data-media-page]');
    for (var i = 0; i < roots.length; i++) {
      var media = all[roots[i].getAttribute('data-media-page')] || {};
      var slots = roots[i].querySelectorAll('.media-slot[data-slot]');
      for (var j = 0; j < slots.length; j++) {
        renderSlot(slots[j], media[slots[j].getAttribute('data-slot')]);
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
