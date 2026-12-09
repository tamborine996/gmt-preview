/* Homepage campaign tiles (9 December 2026). Items in data/coming-up.json that carry a "tile" show here: a still row
   right under the gold strip, one tile per campaign (the Gift Aid drive, the course), each a link to the campaign's
   own page. js/coming-up.js hands them over (window.comingUpTiles, the comingup:tiles event) and keeps them out of the
   strip. Nothing moves. With no current tiles the section stays hidden.
   A tile's fields: order (lower comes first), icon ("giftaid" or "course": symbols in images/icons/tile-icons.svg),
   label (the small line above the title), title, line (the line under it), url (where it goes). */
(() => {
    'use strict';

    const section = document.getElementById('home-tiles');
    if (!section) return;
    const grid = section.querySelector('.home-tiles-grid');
    const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const ICONS = new Set(['giftaid', 'course']);
    const CHEVRON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

    let shown = false;
    function render(items) {
        if (shown) return;
        shown = true;
        const order = tile => (Number.isFinite(tile.order) ? tile.order : 50);
        const tiles = (items || []).map(item => item.tile && { ...item.tile, id: item.id })
            .filter(tile => tile && tile.title && tile.url).sort((a, b) => order(a) - order(b));
        if (!tiles.length) return;
        grid.innerHTML = tiles.map(tile => `
            <a class="home-tile" href="${escape(tile.url)}" data-id="${escape(tile.id)}">
                ${ICONS.has(tile.icon) ? `<span class="home-tile-icon" aria-hidden="true"><svg viewBox="0 0 64 64"><use href="images/icons/tile-icons.svg#tile-${tile.icon}"/></svg></span>` : ''}
                <span class="home-tile-words">
                    ${tile.label ? `<span class="home-tile-label">${escape(tile.label)}</span>` : ''}
                    <span class="home-tile-title">${escape(tile.title)}</span>
                    ${tile.line ? `<span class="home-tile-line">${escape(tile.line)}</span>` : ''}
                </span>
                <span class="home-tile-go">${CHEVRON}</span>
            </a>`).join('');
        section.hidden = false;
    }

    // js/coming-up.js loads separately; take its list whether it arrived before this script or arrives after.
    if (window.comingUpTiles) render(window.comingUpTiles);
    else document.addEventListener('comingup:tiles', event => render(event.detail), { once: true });
})();
