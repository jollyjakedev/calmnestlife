# CalmNest LLC — official website

Static website for **CalmNest LLC**, a publisher of casual, hyper-casual and cozy
mobile games. Deployed with GitHub Pages at <https://calmnestlife.com>.

> **`SPEC.md` is the generative spec for this site.** It opens with a single YAML
> `CONFIG` block (company, domain, emails, address, product, genres, platforms,
> support hours, compliance baseline, theme, art prompts). Change that block and
> follow `SPEC.md` §1 to generate a fully equivalent site for another company —
> same design system, same page structure, same platform-compliance copy, same
> deployment pipeline.

## Pages

Source files are flat `.html` files; the published URLs are **extensionless**
(GitHub Pages resolves `/privacy` to `privacy.html`).

| Source file | Published URL | Purpose |
| --- | --- | --- |
| `index.html` | `/` | Home |
| `games.html` | `/games` | Our Games (catalog + storefront availability, incl. `MiniGames`) |
| `business.html` | `/business` | Our Business (scope, model, channels, markets, company facts) |
| `about.html` | `/about` | About Us (story, values, registered details) |
| `contact.html` | `/contact` | Contact Us (support inboxes + form + FAQ) |
| `privacy.html` | `/privacy` | Privacy Policy (incl. Google Play Data Safety mapping) |
| `terms.html` | `/terms` | Terms of Service (IAA/IAP, refunds, arbitration) |
| `copyright.html` | `/copyright` | Copyright Notice (DMCA notice / counter-notice) |
| `data-deletion.html` | `/data-deletion` | Data Deletion Request instructions |
| `404.html` | — | Not-found page |

## Structure

```
assets/
  css/style.css      cartoon design system (CSS variables, responsive)
  js/main.js         nav toggle, scroll reveal, TOC spy, contact form -> mailto
  fonts/             self-hosted Baloo 2 + Nunito (SIL OFL 1.1)
  img/               generated cartoon artwork
serve.py             local preview server with extensionless-URL mapping
```

No build step, no framework, no analytics, no third-party requests. Fonts and
images are served from this domain only.

## Platform compliance notes

* Privacy policy matches the Google Play Data Safety table and the App Store
  privacy labels; see section 16 of `privacy.html`.
* `data-deletion.html` is linked from every store-facing surface (Facebook,
  TikTok, Google Play and Apple all require a working deletion URL).
* Advertising partners, opt-outs, `Limit Ad Tracking` and `Global Privacy
  Control` are documented; the site itself sets no cookies or trackers.
* Terms cover IAA/IAP, store refunds, Colorado governing law and an
  individual-arbitration agreement with a 30-day opt-out.
* `CNAME` binds the custom domain; GitHub Pages "Enforce HTTPS" is enabled.

## Local preview

```bash
python3 serve.py          # http://localhost:8080/
```

`serve.py` maps extensionless paths to their `.html` source, exactly like
GitHub Pages does. The stock `python3 -m http.server` cannot do that and will
404 on `/privacy`.

## Deploy

**Every push to `main` publishes automatically.** `.github/workflows/pages.yml`
collects the site into `_site`, verifies all ten pages are present, and deploys
with `actions/deploy-pages`; the Pages site uses this workflow as its build
source. Re-run it manually any time from the repo's **Actions** tab.

The custom domain requires the following DNS records at the registrar:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `jollyjakedev.github.io` |

Then enable **Settings → Pages → Enforce HTTPS**.
