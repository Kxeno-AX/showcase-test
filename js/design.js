/* =========================================================
   DESIGN.JS — Design gallery (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    // { title: 'Brand System — NEXUS', meta: 'Design · Branding', img: 'assets/img/design1.jpg', link: 'https://behance.net/...' },
    ...placeholderItems(8, 'Design Piece')
  ];
  document.getElementById('designGallery').innerHTML = items.map(galleryTile).join('');
});