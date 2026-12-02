# Deployment

The public site is hosted on GitHub Pages at
https://professional-jfr.github.io/Resume-Variations/. The repository's Pages configuration
publishes the root of `main`; updates merged to `main` become public automatically.
The CI workflow checks the TypeScript build and local site references, but it does not
gate the legacy Pages publisher. Review pull requests and confirm CI is green before
merging changes that affect the site.

## Local production-like check

```sh
npm ci
npm test
```

The site is static and needs no server, runtime secrets, or database. To host it
elsewhere, publish the repository's HTML pages, `styles.css`, and `dist/` directory
as static assets. Preserve the `/Resume-Variations/` base path when using a project-site URL, or
adjust links if publishing at a domain root.

## Rollback

Revert the deployment commit and merge the revert to `main`. GitHub Pages republishes
the restored site from the branch source.
