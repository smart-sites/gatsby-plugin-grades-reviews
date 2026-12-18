'use strict';

/** Checks the plugin options in gatsby-config. */
exports.pluginOptionsSchema = ({ Joi }) =>
  Joi.object({
    loader: Joi.boolean()
      .default(true)
      .description('Add the Grades.com loader script to every page. Set to false when the site already loads https://app.grades.com/embed/widget.js.'),
  });
