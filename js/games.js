/* =========================================================
   GAMES.JS — Game dev list (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    // { title: 'Jam Build — Sandstorm', meta: 'Game · Prototype', link: 'https://github.com/user/game' },
    ...placeholderItems(6, 'Game Project')
  ];
  document.getElementById('gamesList').innerHTML = items.map(listRow).join('');
});