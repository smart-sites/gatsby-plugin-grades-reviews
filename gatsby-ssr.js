'use strict';

const React = require('react');
const { LOADER_URL } = require('./widget.js');

/**
 * Adds the Grades.com loader script once, at the end of <body>, on every page. It fills every widget element on
 * the page, also ones added later by client-side navigation. Turn it off with { loader: false }.
 */
exports.onRenderBody = ({ setPostBodyComponents }, pluginOptions) => {
  if (pluginOptions && pluginOptions.loader === false) return;

  setPostBodyComponents([
    React.createElement('script', { key: 'grades-widget-loader', src: LOADER_URL, defer: true }),
  ]);
};
