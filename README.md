# Shariah Investments — website

React + Vite site for [shariahinvestments.in](https://shariahinvestments.in), hosted on Hostinger as static files.

## Where articles come from

Articles are written and published in the **Sapient admin dashboard**
(sapientconsultant.in/admin → Posts → *Shariah Investments* tab). This site has no admin of its own.

1. The dashboard serves published posts as JSON:
   `https://sapientconsultant.in/api/public/shariah-investments/articles/` (and `/categories/`).
2. `npm run build` downloads them (`scripts/fetch-content.mjs` → `src/data/generated/content.json`),
   builds the app, then `scripts/prerender.mjs` writes a full HTML page for every route
   (titles, descriptions, share previews, structured data and article text), plus
   `sitemap.xml`, `robots.txt`, `404.html` and the Apache `.htaccess`.
3. Publishing, editing, unpublishing or deleting a post in the dashboard sends a
   `content-updated` event to this repo. The **Build and deploy** GitHub Actions workflow
   rebuilds the site and uploads `dist/` to Hostinger over FTP — live in a few minutes.

## Run locally

```bash
npm install
npm run dev      # downloads the latest articles first (keeps the last download if offline)
npm run build    # production build into dist/ (fails if the feed can't be read)
npm run preview  # serve dist/
```

`CONTENT_FEED_URL` overrides the feed address (default `https://sapientconsultant.in/api/public/shariah-investments`).

## Deployment (GitHub Actions → Hostinger)

Repository secrets (Settings → Secrets and variables → Actions → Secrets):

| Secret | Value |
| --- | --- |
| `FTP_SERVER` | Hostinger FTP host |
| `FTP_USERNAME` | FTP username |
| `FTP_PASSWORD` | FTP password |
| `FTP_SERVER_DIR` | Upload folder, usually `/public_html/` (must end with `/`) |

Repository variables (same page → Variables):

| Variable | Value |
| --- | --- |
| `DEPLOY_ENABLED` | `true` to upload. Until it is set, the workflow builds but uploads nothing. |
| `FTP_PROTOCOL` | Optional: `ftp` if Hostinger rejects FTPS (default `ftps`). |

Run a deploy by hand: Actions → Build and deploy → Run workflow.

## Redirects from the old WordPress site

`scripts/redirects.json` maps the old WordPress post URLs to `/articles/<slug>/` (301).
Old month archives (`/2019/11/`) redirect to `/archives/2019/11/`.

## Stack

React 18 · Vite · React Router · Lucide React · modular CSS with design tokens
