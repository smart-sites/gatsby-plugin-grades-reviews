'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { renderToStaticMarkup } = require('react-dom/server');
const { testPluginOptionsSchema } = require('gatsby-plugin-utils');
const { onRenderBody } = require('../gatsby-ssr.js');
const { pluginOptionsSchema } = require('../gatsby-node.js');
const plugin = require('../index.js');

function render(options) {
  const added = [];
  onRenderBody({ setPostBodyComponents: (components) => added.push(...components) }, options);
  return added;
}

test('the loader script is added once at the end of the body', () => {
  const added = render({ plugins: [] });

  assert.equal(added.length, 1);
  assert.equal(added[0].key, 'grades-widget-loader');
  assert.equal(renderToStaticMarkup(added[0]), '<script src="https://app.grades.com/embed/widget.js" defer=""></script>');
});

test('loader: false adds nothing', () => {
  assert.deepEqual(render({ plugins: [], loader: false }), []);
});

test('the options schema accepts a boolean loader only', async () => {
  assert.equal((await testPluginOptionsSchema(pluginOptionsSchema, {})).isValid, true);
  assert.equal((await testPluginOptionsSchema(pluginOptionsSchema, { loader: false })).isValid, true);
  assert.equal((await testPluginOptionsSchema(pluginOptionsSchema, { loader: 'yes' })).isValid, false);
});

test('the package exports the component and the helpers', () => {
  assert.equal(typeof plugin.GradesReviews, 'function');
  assert.equal(plugin.LOADER_URL, 'https://app.grades.com/embed/widget.js');
  assert.equal(typeof plugin.widgetAttributes, 'function');
});
