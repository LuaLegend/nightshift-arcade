(() => {
  const games = Array.isArray(window.NIGHTSHIFT_GAMES) ? window.NIGHTSHIFT_GAMES : [];
  const grid = document.getElementById('gameGrid');
  if (!grid) return;

  const search = document.getElementById('searchInput');
  const sort = document.getElementById('sortSelect');
  const count = document.getElementById('libraryCount');
  const empty = document.getElementById('emptyState');
  const savedToggle = document.getElementById('savedToggle');
  let genre = 'All';
  let savedOnly = false;

  function readSaved() {
    try {
      const stored = JSON.parse(localStorage.getItem('nightshift:saved') || '[]');
      return new Set(Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : []);
    } catch (_) {
      return new Set();
    }
  }

  const saved = readSaved();
  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

  function writeSaved() {
    try {
      localStorage.setItem('nightshift:saved', JSON.stringify([...saved]));
    } catch (_) {
      // The library remains usable when browser storage is unavailable.
    }
  }

  function render() {
    let list = games.filter(game =>
      (genre === 'All' || game.genre.includes(genre)) &&
      (!savedOnly || saved.has(game.id))
    );

    const query = search.value.trim().toLowerCase();
    if (query) {
      list = list.filter(game =>
        [game.title, game.description, game.studio, ...game.genre, ...game.tags]
          .join(' ')
          .toLowerCase()
          .includes(query)
      );
    }

    if (sort.value === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort.value === 'genre') {
      list.sort((a, b) => a.genre[0].localeCompare(b.genre[0]) ||
        a.title.localeCompare(b.title));
    } else if (sort.value === 'featured') {
      list.sort((a, b) => Number(b.featured) - Number(a.featured) ||
        a.title.localeCompare(b.title));
    }

    count.textContent = `${list.length} ${list.length === 1 ? 'GAME' : 'GAMES'} IN THE LIBRARY`;
    grid.innerHTML = list.map(game => {
      const isSaved = saved.has(game.id);
      return `<article class="game-card">
        <div class="cover" style="--cover:${esc(game.cover)}">
          <span class="cover-tag">${game.featured ? 'EDITOR’S PICK' : esc(game.genre[0].toUpperCase())}</span>
          <button class="save-game ${isSaved ? 'saved' : ''}" data-save="${esc(game.id)}"
            aria-label="${isSaved ? 'Remove' : 'Save'} ${esc(game.title)}"
            aria-pressed="${isSaved}" title="${isSaved ? 'Remove from saved games' : 'Save game'}">
            ${isSaved ? '♥' : '♡'}
          </button>
          <span class="cover-symbol">${esc(game.symbol)}</span>
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span class="card-genre">${esc(game.genre.join(' · '))}</span>
            <span class="launch-type">${esc(game.mode.toUpperCase())}</span>
          </div>
          <h3>${esc(game.title)}</h3>
          <p>${esc(game.description)}</p>
          <div class="card-bottom">
            <span>${esc(game.studio)}</span>
            <a class="play-link" href="play.html?id=${encodeURIComponent(game.id)}">VIEW GAME ↗</a>
          </div>
        </div>
      </article>`;
    }).join('');
    empty.hidden = list.length !== 0;
  }

  document.querySelectorAll('.genre-chip').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.genre === genre));
    button.addEventListener('click', () => {
      genre = button.dataset.genre;
      document.querySelectorAll('.genre-chip').forEach(chip => {
        const selected = chip === button;
        chip.classList.toggle('selected', selected);
        chip.setAttribute('aria-pressed', String(selected));
      });
      render();
    });
  });

  search.addEventListener('input', render);
  sort.addEventListener('change', render);

  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-save]');
    if (!button) return;
    const id = button.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    writeSaved();
    render();
  });

  savedToggle.addEventListener('click', event => {
    savedOnly = !savedOnly;
    event.currentTarget.classList.toggle('active', savedOnly);
    event.currentTarget.textContent = savedOnly ? '♥' : '♡';
    event.currentTarget.setAttribute('aria-pressed', String(savedOnly));
    render();
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    genre = 'All';
    search.value = '';
    sort.value = 'featured';
    savedOnly = false;
    savedToggle.classList.remove('active');
    savedToggle.textContent = '♡';
    savedToggle.setAttribute('aria-pressed', 'false');
    document.querySelectorAll('.genre-chip').forEach(chip => {
      const selected = chip.dataset.genre === 'All';
      chip.classList.toggle('selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
    render();
  });

  savedToggle.setAttribute('aria-pressed', 'false');
  render();
})();
