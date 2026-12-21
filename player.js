(() => {
  const games = Array.isArray(window.NIGHTSHIFT_GAMES) ? window.NIGHTSHIFT_GAMES : [];
  const id = new URLSearchParams(location.search).get('id');
  const game = games.find(entry => entry.id === id);
  const screen = document.querySelector('.player-screen');
  const source = document.getElementById('sourceLink');

  function safeUrl(value) {
    try {
      const url = new URL(value, location.href);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch (_) {
      return null;
    }
  }

  function makeLink(className, label, url) {
    const link = document.createElement('a');
    link.className = className;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    return link;
  }

  if (!game) {
    document.title = 'Game not found — NightShift Arcade';
    document.getElementById('gameTitle').textContent = 'Game not found';
    document.getElementById('gameGenre').textContent = 'NIGHTSHIFT ARCADE';
    document.getElementById('sideTitle').textContent = 'Unknown game';
    document.getElementById('gameDescription').textContent =
      'This game is not in the current library.';
    document.getElementById('gameStudio').textContent = '';
    document.getElementById('gameTags').textContent = '';
    document.getElementById('gameLicense').textContent = '';
    source.hidden = true;

    const card = document.createElement('div');
    card.className = 'launch-card';
    const heading = document.createElement('h2');
    heading.textContent = 'This game is not in the library.';
    card.append(heading, makeLink('primary-button', 'Return to library', 'index.html'));
    screen.replaceChildren(card);
    return;
  }

  document.title = `${game.title} — NightShift Arcade`;
  document.getElementById('gameTitle').textContent = game.title;
  document.getElementById('gameGenre').textContent = game.genre.join(' / ').toUpperCase();
  document.getElementById('sideTitle').textContent = game.title;
  document.getElementById('gameDescription').textContent = game.description;
  document.getElementById('gameStudio').textContent = `Created by ${game.studio}`;
  document.getElementById('gameTags').textContent = game.tags.join(' · ');
  document.getElementById('gameLicense').textContent = game.license;

  const sourceUrl = safeUrl(game.source);
  if (sourceUrl) source.href = sourceUrl;
  else source.hidden = true;

  if (game.embed && game.embedUrl) {
    const iframe = document.createElement('iframe');
    iframe.title = game.title;
    iframe.src = safeUrl(game.embedUrl) || '';
    iframe.allow = 'fullscreen; gamepad';
    iframe.loading = 'eager';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';

    const card = document.createElement('div');
    card.className = 'launch-card';
    card.style.marginTop = '16px';
    const message = document.createElement('p');
    message.textContent = 'If the embedded game does not load, open its official page directly.';
    const actions = document.createElement('div');
    actions.className = 'launch-actions';

    const gameUrl = safeUrl(game.url);
    if (gameUrl) actions.append(makeLink('primary-button', 'OPEN OFFICIAL GAME ↗', gameUrl));
    if (sourceUrl) actions.append(makeLink('secondary-button', 'SOURCE & CREDITS', sourceUrl));
    card.append(message, actions);
    screen.replaceChildren(iframe, card);
  } else {
    const card = document.createElement('div');
    card.className = 'launch-card';

    const symbol = document.createElement('div');
    symbol.className = 'launch-symbol';
    symbol.textContent = game.symbol;
    const eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    eyebrow.style.justifyContent = 'center';
    eyebrow.textContent = 'OFFICIAL GAME DESTINATION';
    const heading = document.createElement('h2');
    heading.textContent = game.title;
    const description = document.createElement('p');
    description.textContent = game.description;
    const hostingNote = document.createElement('p');
    hostingNote.textContent =
      'This title is hosted by its creator or an established game host. Open the official playable version to start playing.';
    const actions = document.createElement('div');
    actions.className = 'launch-actions';

    const gameUrl = safeUrl(game.url);
    if (gameUrl) actions.append(makeLink('primary-button', 'PLAY GAME ↗', gameUrl));
    if (sourceUrl) actions.append(makeLink('secondary-button', 'SOURCE & CREDITS', sourceUrl));
    card.append(symbol, eyebrow, heading, description, hostingNote, actions);
    screen.replaceChildren(card);
  }
})();
