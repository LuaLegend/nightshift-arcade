const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function loadCatalogue() {
  const context = { window: {} };
  vm.runInNewContext(
    fs.readFileSync('games.js', 'utf8'),
    context,
    { filename: 'games.js' }
  );
  return context.window.NIGHTSHIFT_GAMES;
}

test('catalogue entries have unique ids and complete required fields', () => {
  const games = loadCatalogue();
  assert.ok(games.length > 0);
  assert.equal(new Set(games.map(game => game.id)).size, games.length);

  for (const game of games) {
    for (const field of [
      'id', 'title', 'genre', 'studio', 'description', 'tags',
      'symbol', 'cover', 'mode', 'url', 'source', 'license'
    ]) {
      assert.notEqual(game[field], undefined, `${game.id}: missing ${field}`);
    }
    assert.ok(Array.isArray(game.genre));
    assert.ok(Array.isArray(game.tags));
    assert.ok(game.url.startsWith('https://'), `${game.id}: URL must use HTTPS`);
  }
});

test('2048 is marked for embedding and has an official fallback', () => {
  const games = loadCatalogue();
  const game2048 = games.find(game => game.id === '2048');
  assert.ok(game2048);
  assert.equal(game2048.embed, true);
  assert.ok(game2048.embedUrl);
  assert.equal(game2048.url, game2048.embedUrl);
});
