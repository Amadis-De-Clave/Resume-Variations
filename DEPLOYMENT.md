# Deployment

The public site is hosted on GitHub Pages at
https://amadis-de-clave.github.io/Resume-Variations/. The repository's Pages configuration
publishes the root of `main`; updates merged to `main` become public automatically.
Run the local checks below before publishing changes; the Pages publisher does not
run them automatically.

## Local production-like check

```sh
npm ci
npm test
```

The site is static and needs no server, runtime secrets, or database. React is
bundled into `dist/resume-selector.js`, so hosting does not require a separate
React CDN or runtime setup. To host it elsewhere, publish the repository's HTML
pages, `styles.css`, and `dist/` directory as static assets. Preserve the
`/Resume-Variations/` base path when using a project-site URL, or adjust links if
publishing at a domain root.

## Rollback

Revert the deployment commit and merge the revert to `main`. GitHub Pages republishes
the restored site from the branch source.
