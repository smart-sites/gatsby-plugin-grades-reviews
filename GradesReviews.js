'use strict';

const React = require('react');
const { widgetAttributes } = require('./widget.js');

/**
 * Shows a Grades.com review widget.
 *
 *   <GradesReviews widget="SAVED_WIDGET_ID" />
 *   <GradesReviews type="carousel" publishableKey="gk_pub_..." theme="dark" />
 *
 * Renders one empty element on the server and in the browser; the Grades.com loader script fills it (also after
 * client-side navigation). className, style and id go on the element; every other prop is a widget setting.
 *
 * @param {object} props
 * @param {string} [props.widget]         A saved widget id from my.grades.com > Review Widgets, or a publishable key starting with gk_.
 * @param {string} [props.publishableKey] A publishable website key, for a widget described by its type and settings.
 * @param {string} [props.type]           The layout, such as "carousel", "grid", "list", "badge" or "pill".
 * @param {Record<string, string|number|boolean>} [props.options] More widget settings, written as data attributes.
 */
function GradesReviews(props) {
  const { className, style, id, children, ...settings } = props || {};
  const { tag, attributes } = widgetAttributes(settings);

  const elementProps = {
    // A new element when the widget changes: the loader fills each element once.
    key: attributes.map(([name, value]) => `${name}=${value}`).join('&'),
    className: className ? `grades-widget ${className}` : 'grades-widget',
    // The loader puts the widget's frame inside this element, often before React hydrates the page:
    // React must leave the element's content alone and not warn about it.
    dangerouslySetInnerHTML: { __html: '' },
    suppressHydrationWarning: true,
  };

  if (id !== undefined) elementProps.id = id;
  if (style !== undefined) elementProps.style = style;

  for (const [name, value] of attributes) elementProps[name] = value;

  return React.createElement(tag, elementProps);
}

module.exports = GradesReviews;
module.exports.default = GradesReviews;
module.exports.GradesReviews = GradesReviews;
