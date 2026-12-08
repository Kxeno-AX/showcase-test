/* =========================================================
   ART.JS — Art gallery (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('artGallery').innerHTML =
    placeholderItems(8, 'Artwork').map(galleryTile).join('');
});