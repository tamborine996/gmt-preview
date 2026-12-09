/* Campaigns on the masjid photograph (9 December 2026). Items in data/coming-up.json that carry a "tile" show as a
   frosted panel laid on the welcome photograph: one row per campaign (the Gift Aid drive, the course), each a link to
   the campaign's own page. Nothing moves. js/coming-up.js hands them over (window.comingUpTiles, the comingup:tiles
   event) and keeps them out of the gold strip. With no current campaigns the photograph shows on its own.
   ?look=dark on the address gives the dark green frost instead of the light one (for comparing on staging).
   A tile's fields: order (lower comes first), label (the small line above the title), title, url (where it goes). */
(() => {
    'use strict';

    const photo = document.querySelector('.hero-slide--welcome .hero-photo');
    if (!photo) return;
    const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const CHEVRON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

    let shown = false;
    function render(items) {
        if (shown) return;
        shown = true;
        const order = tile => (Number.isFinite(tile.order) ? tile.order : 50);
        const tiles = (items || []).map(item => item.tile && { ...item.tile, id: item.id })
            .filter(tile => tile && tile.title && tile.url).sort((a, b) => order(a) - order(b));
        if (!tiles.length) return;
        const dark = new URLSearchParams(window.location.search).get('look') === 'dark';
        const panel = document.createElement('nav');
        panel.className = dark ? 'hero-frost hero-frost--dark' : 'hero-frost';
        panel.setAttribute('aria-label', 'Highlights');
        panel.innerHTML = tiles.map(tile => `
            <a class="hero-frost-row" href="${escape(tile.url)}" data-id="${escape(tile.id)}">
                <span class="hero-frost-words">
                    ${tile.label ? `<span class="hero-frost-label">${escape(tile.label)}</span>` : ''}
                    <span class="hero-frost-title">${escape(tile.title)}</span>
                </span>
                <span class="hero-frost-go">${CHEVRON}</span>
            </a>`).join('');
        photo.appendChild(panel);
        photo.classList.add('has-frost');
    }

    // js/coming-up.js loads separately; take its list whether it arrived before this script or arrives after.
    if (window.comingUpTiles) render(window.comingUpTiles);
    else document.addEventListener('comingup:tiles', event => render(event.detail), { once: true });
})();
