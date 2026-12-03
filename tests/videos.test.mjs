// Checks the built landing (dist/index.html): the video section embeds the final About videos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const embed = (id) => new RegExp(`<iframe[^>]+src="https://www\\.youtube-nocookie\\.com/embed/${id}"`);

test('the video section embeds the final About-the-Product video', () => {
  assert.match(html, embed('MiXk_jPeWRU'));
});

test('the video section embeds the About-the-Team video', () => {
  assert.match(html, embed('uULrpdWm8vU'));
});

test('the previous About-the-Product video is no longer embedded', () => {
  assert.doesNotMatch(html, /J5McKSZXYkY/);
});
