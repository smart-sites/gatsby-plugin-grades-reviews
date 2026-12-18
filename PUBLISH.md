# Publishing gatsby-plugin-grades-reviews

npm trusted publishing (no stored token, with provenance) can only be attached to a package that already exists,
so the first release is manual. Everything after that is a tag push.

## One time

1. Check out the repo at the commit to release and run the tests:
   ```sh
   npm ci && npm test
   npm pack --dry-run        # should list only index.js, index.d.ts, GradesReviews.js, widget.js, gatsby-ssr.js, gatsby-node.js, README.md, LICENSE, package.json
   ```
2. Sign in and publish the first version by hand (security key):
   ```sh
   npm publish --access public --provenance=false --auth-type=web
   ```
   (`--provenance=false` because provenance needs a CI runner; the later releases from GitHub Actions carry it.)
3. On npmjs.com open the package > Settings > Trusted Publisher > GitHub Actions, and enter:
   - Organization or user: `smart-sites`
   - Repository: `gatsby-plugin-grades-reviews`
   - Workflow filename: `publish.yml`
   - Environment name: `npm`
4. The GitHub environment `npm` already exists in the repo (Settings > Environments). No secrets are needed.
5. Optional but recommended: in the package's Settings > Publishing access choose "Require two-factor
   authentication and disallow tokens".

## Every later release

```sh
npm version patch        # or minor / major; this commits and creates the vX.Y.Z tag
git push --follow-tags
```

The `Publish` workflow checks the tag matches `package.json`, runs the tests and publishes with provenance.

## Gatsby plugin library

Nothing to submit. gatsbyjs.com/plugins indexes every npm package with the keyword `gatsby-plugin` (this package
has it), so it appears after the first publish, usually within a day. The README is shown as the plugin's page.
