/* =========================================================
   VIDEO.JS — Video gallery (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    // { title: 'Short Film — Dust', meta: 'Video · 3:12', img: 'assets/img/video1_thumb.jpg', link: 'https://youtube.com/watch?v=...' },
    ...placeholderItems(8, 'Video Piece')
  ];
  document.getElementById('videoGallery').innerHTML = items.map(galleryTile).join('');
});