/* =========================================================
   ART.JS — Art gallery (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    { title: 'Nine', meta: 'Art · Illustration', img: 'assets/img/Nine.png'
    },
    { title: 'Spirit Background (Concept)', meta: 'Art · Concept',
      // URL-encoded path (space + parentheses)
      img: 'assets/img/Spirit%20Backround%20(Concept).png'
    },
    // { title: 'Concept Sheet — Arrakis', meta: 'Art · Concept', img: 'assets/img/art1.jpg', link: 'https://github.com/user/repo' },
    // { title: 'Character Turnaround',    meta: 'Art · 2D',      img: 'assets/img/art2.jpg', link: 'https://artstation.com/...' },
    ...placeholderItems(8, 'Artwork') // remove as real entries are added
  ];
  document.getElementById('artGallery').innerHTML = items.map(galleryTile).join('');
});