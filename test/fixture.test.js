'use strict';

// Builds the small site in fixture/ with `gatsby build` and checks the pages it writes.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'fixture');
const LOADER = '<script src="https://app.grades.com/embed/widget.js" defer="">';

test('gatsby build renders the widgets and the loader', { timeout: 300000 }, () => {
  const gatsby = require.resolve('gatsby/cli.js');
  execFileSync(process.execPath, [gatsby, 'build'], { cwd: root, stdio: 'pipe', env: { ...process.env, GATSBY_TELEMETRY_DISABLED: '1', CI: 'true' } });

  const home = readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
  assert.ok(home.includes('<div class="grades-widget" data-grades-widget="saved" data-widget-id="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10"></div>'));
  assert.ok(home.includes('<span class="grades-widget" data-grades-widget="pill" data-key="gk_pub_demo" data-theme="dark" data-show-rating-word="true"></span>'));
  assert.equal(home.split(LOADER).length - 1, 1);
  assert.ok(home.indexOf(LOADER) > home.indexOf('data-grades-widget="pill"'));

  const plain = readFileSync(path.join(root, 'public', 'plain', 'index.html'), 'utf8');
  assert.ok(plain.includes('No widget here'));
  assert.equal(plain.split(LOADER).length - 1, 1);
});
