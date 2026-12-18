// A small Gatsby site that uses the plugin from this repository (by path) and the gatsby, react and react-dom
// installed in the repository root.
module.exports = {
  siteMetadata: { title: 'Grades.com reviews fixture' },
  plugins: [{ resolve: require.resolve('..') }],
};
