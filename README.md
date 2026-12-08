# showcase-test

Notes for future reference
Each page is a separate HTML file. Shared header/nav/footer/toast/back-to-top are injected by js/shell.js — so pages stay lean and consistent.

Page identity is set via //<body data-page="...">//, which shell.js reads to highlight the active nav item.

Placeholders: all gallery/list content comes from placeholderItems() and comingSoon() toasts; the assets/img/placeholder.svg is a real SVG used as the thumbnail. Replace PLACEHOLDER_IMG or the generator arrays to swap in real work.

Per-page CSS lives in css/pages.css (themes for art/audio/video/games/design/photo) and css/contact.css (contact). Each page loads all stylesheets for simplicity — trim per page according to preference.

Non-placeholder code (validation, routing, nav highlighting, toast system, back-to-top, gallery/list renderers) is fully functional.

To wire real links: change comingSoon('Discord') → window.open('https://discord.gg/...'), and populate the per-page JS arrays with real data.

assets folder only needs assets/img/placeholder.svg; add real images there as they arrive and point galleryTile at their paths.

----

◕ ◞ ◕ This project was made by Kxeno-AX using https://netnet.studio