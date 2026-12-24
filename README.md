# CalmNest LLC — official website

Static website for **CalmNest LLC**, a US publisher of casual, hyper-casual and cozy
mobile games. Deployed with GitHub Pages at <https://calmnestlife.com>.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `games.html` | Our Games (catalog + storefront availability, incl. `ttminis`) |
| `business.html` | Our Business (scope, model, channels, markets, company facts) |
| `about.html` | About Us (story, values, registered details) |
| `contact.html` | Contact Us (support inboxes + form + FAQ) |
| `privacy.html` | Privacy Policy (incl. Google Play Data Safety mapping) |
| `terms.html` | Terms of Service (IAA/IAP, refunds, US arbitration) |
| `copyright.html` | Copyright Notice (DMCA notice / counter-notice) |
| `data-deletion.html` | Data Deletion Request instructions |
| `404.html` | Not-found page |

## Structure

```
assets/
  css/style.css      cartoon design system (CSS variables, responsive)
  js/main.js         nav toggle, scroll reveal, TOC spy, contact form -> mailto
  fonts/             self-hosted Baloo 2 + Nunito (SIL OFL 1.1)
  img/               generated cartoon artwork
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
* Terms cover IAA/IAP, store refunds, Colorado governing law and a US
  individual-arbitration agreement with a 30-day opt-out.
* `CNAME` binds the custom domain; GitHub Pages "Enforce HTTPS" is enabled.

## Local preview

```bash
python3 -m http.server 8080
```

## Deploy

Push to `main`; GitHub Pages serves the repository root. The custom domain
requires the following DNS records at the registrar:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `jollyjakedev.github.io` |

Then enable **Settings → Pages → Enforce HTTPS**.
