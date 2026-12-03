// Checks the built landing (dist/index.html): every call to action must lead somewhere real (TP1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const APK = 'https://github.com/1ASI0728-2620-9056-Quadrapp/quadrapp-frontend-mobile/releases/latest/download/quadrapp.apk';
const CONSOLE = 'https://quadrapp-admin-web.vercel.app';

test('the Android download button links to the latest APK', () => {
  assert.match(html, new RegExp(`<a[^>]+href="${APK}"[^>]*>[\\s\\S]*?Descargar para Android`));
});

test('the landing never links the internal platform console', () => {
  assert.doesNotMatch(html, /quadrapp-admin-web/);
  assert.doesNotMatch(html, /Consola web|consola web/);
});

test('the iOS slot says it is coming soon and is not a link', () => {
  assert.doesNotMatch(html, /Descargar para iOS/);
  assert.match(html, /<span[^>]+class="btn-download secondary-dl is-disabled"[^>]*aria-disabled="true"[^>]*>\s*<span[^>]*>Próximamente en iOS<\/span>/);
});

test('no download call to action is a link-less button', () => {
  assert.doesNotMatch(html, /<button[^>]*class="btn-download/);
});
