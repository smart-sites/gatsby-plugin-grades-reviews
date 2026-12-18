'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToString, renderToStaticMarkup } = require('react-dom/server');
const { JSDOM } = require('jsdom');
const GradesReviews = require('../GradesReviews.js');

const h = React.createElement;

test('a saved widget id renders the keyless saved widget element', () => {
  assert.equal(
    renderToStaticMarkup(h(GradesReviews, { widget: '3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10' })),
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10"></div>'
  );
});

test('a keyed pill is a span, with settings as data attributes', () => {
  assert.equal(
    renderToStaticMarkup(h(GradesReviews, { type: 'pill', publishableKey: 'gk_pub_demo', theme: 'dark', showRatingWord: true })),
    '<span class="grades-widget" data-grades-widget="pill" data-key="gk_pub_demo" data-theme="dark" data-show-rating-word="true"></span>'
  );
});

test('className, style and id go on the element, children are ignored', () => {
  assert.equal(
    renderToStaticMarkup(h(GradesReviews, { widget: 'gk_pub_demo', className: 'reviews', id: 'r', style: { maxWidth: 600 } }, 'ignored')),
    '<div class="grades-widget reviews" id="r" style="max-width:600px" data-grades-widget="carousel" data-key="gk_pub_demo"></div>'
  );
});

test('values are escaped', () => {
  assert.equal(
    renderToStaticMarkup(h(GradesReviews, { widget: 'abc', label: '"><script>alert(1)</script>' })),
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="abc" data-label="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"></div>'
  );
});

test('nothing to show is an error', () => {
  assert.throws(() => renderToStaticMarkup(h(GradesReviews, {})), /widget id/);
});

test('hydration keeps the frame the loader already put in the element, without warnings', async () => {
  const { hydrateRoot } = require('react-dom/client');
  const App = () => h('main', null, h('h1', null, 'Reviews'), h(GradesReviews, { widget: 'abc', theme: 'dark' }));

  const dom = new JSDOM(`<!DOCTYPE html><div id="root">${renderToString(h(App))}</div>`);
  const saved = { window: global.window, document: global.document, IS_REACT_ACT_ENVIRONMENT: global.IS_REACT_ACT_ENVIRONMENT };
  global.window = dom.window;
  global.document = dom.window.document;
  global.IS_REACT_ACT_ENVIRONMENT = true;

  // What https://app.grades.com/embed/widget.js does to the element before React hydrates the page.
  const element = dom.window.document.querySelector('[data-grades-widget]');
  const frame = dom.window.document.createElement('iframe');
  element.appendChild(frame);
  element.setAttribute('data-grades-loaded', '1');
  element.setAttribute('data-grades-state', 'ready');

  const errors = [];
  const original = console.error;
  console.error = (...args) => errors.push(args.join(' '));

  try {
    const { act } = React;
    await act(async () => {
      hydrateRoot(dom.window.document.getElementById('root'), h(App), {
        onRecoverableError: (error) => errors.push(String(error)),
      });
    });
  } finally {
    console.error = original;
    global.window = saved.window;
    global.document = saved.document;
    global.IS_REACT_ACT_ENVIRONMENT = saved.IS_REACT_ACT_ENVIRONMENT;
  }

  assert.deepEqual(errors, []);
  assert.equal(element.isConnected, true);
  assert.equal(element.firstChild, frame);
  assert.equal(element.getAttribute('data-grades-loaded'), '1');
});
