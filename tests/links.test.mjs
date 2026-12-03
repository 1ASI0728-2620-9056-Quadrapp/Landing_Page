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

test('the drivers section links to the web console instead of a dead iOS button', () => {
  assert.doesNotMatch(html, /Descargar para iOS/);
  assert.match(html, new RegExp(`<a[^>]+href="${CONSOLE}"[^>]*>[\\s\\S]*?Acceder a la consola web`));
});

test('no download call to action is a link-less button', () => {
  assert.doesNotMatch(html, /<button[^>]*class="btn-download/);
});

test('the navigation offers the web console', () => {
  assert.ok((html.match(new RegExp(`href="${CONSOLE}"`, 'g')) ?? []).length >= 2);
});
