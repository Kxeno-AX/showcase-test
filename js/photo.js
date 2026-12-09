/* =========================================================
   PHOTO.JS — Photography gallery (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    { title: 'Wildlife — Pet Study 1', meta: 'Photography · Wildlife', img: 'assets/img/Wildlife_Pet.JPG' },
    { title: 'Wildlife — Pet Study 2', meta: 'Photography · Wildlife', img: 'assets/img/Wildlife_Pet2.JPG' },
    // { title: 'Editorial Set', meta: 'Photography · Editorial', img: 'assets/img/...', link: 'https://...' },
    ...placeholderItems(6, 'Photo Set')
  ];
  document.getElementById('photoGallery').innerHTML = items.map(galleryTile).join('');
});