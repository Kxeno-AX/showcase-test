/* =========================================================
   AUDIO.JS — Sound design list (placeholders)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    // { title: 'Ambient Loop Pack', meta: 'Audio · SFX', link: 'https://github.com/user/audio-pack' },
    ...placeholderItems(6, 'Audio Track')
  ];
  document.getElementById('audioList').innerHTML = items.map(listRow).join('');
});