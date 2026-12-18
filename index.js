'use strict';

/**
 * Grades.com reviews for Gatsby.
 *
 *   import { GradesReviews } from 'gatsby-plugin-grades-reviews';
 *   <GradesReviews widget="SAVED_WIDGET_ID" />
 *
 * The plugin (gatsby-ssr.js) adds the Grades.com loader script once at the end of every page.
 */

const GradesReviews = require('./GradesReviews.js');
const { LOADER_URL, widgetAttributes, renderWidget } = require('./widget.js');

module.exports = { GradesReviews, LOADER_URL, widgetAttributes, renderWidget };
