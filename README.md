# Evergreen Spiritual Soul-Path Coaching Academy

Static website for Evergreen Spiritual Soul-Path Coaching Academy, a soul-path coaching practice of Loyal Jonez (legal and business name: Alicia L. Wade, sole proprietor, Washington State).

This repository replaces the IONOS WordPress site at `soul-pathcoaching.com`. The domain stays with the owner. There is no `CNAME` file yet.

Expected GitHub Pages URL after Pages is enabled and `main` is published:

**https://aliciawade.github.io/evergreen-soul-path-academy/**

Owned custom domain (DNS still points at IONOS; do not add a `CNAME` file until DNS is ready to change):

**https://soul-pathcoaching.com/**

The site uses relative paths so it works on the GitHub Pages project URL and later on the custom domain.

## Legal templates — not legal advice

The Privacy Policy, Terms of Use, Disclaimer, and Cookies pages are **templates to review with an attorney**. They are not legal advice. Each legal page also carries this notice.

The previous WordPress site did not publish Privacy, Terms, Disclaimer, or Cookies pages. These pages follow the sister-site template approach.

Replace these clearly marked placeholders before relying on the contact details:

- `[BUSINESS CONTACT EMAIL]`
- `[BUSINESS MAILING ADDRESS]`

The previous public site did not publish a contact email or mailing address. Do not guess them.

Do not invent testimonials, statistics, credentials, or results. This site currently has no testimonials.

## What is on the site

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| Services | `/services/` |
| Booking | `/booking/` |
| Pricing | `/pricing/` |
| Contact | `/contact/` |
| Blog | `/blog/` |
| Daily practice post | `/daily-spiritual-practice-for-beginners/` |
| Spiritual Wellness category | `/category/spiritual-wellness/` |
| Privacy Policy | `/legal/privacy.html` |
| Terms of Use | `/legal/terms.html` |
| Disclaimer | `/legal/disclaimer.html` |
| Cookies | `/legal/cookies.html` |

Old WordPress paths are kept where practical, using folder `index.html` files so `/services/` and similar URLs still work.

## Content carried over

Page text, membership names and prices, workshop names, the one published blog post, SEO titles, and the original page images come from the December 23, 2026 public backup of soul-pathcoaching.com, checked against the live site.

Published membership prices:

- Seeker — $29/month
- Pathfinder — $59/month
- Soul Mastery — $99/month

The previous pages did not describe every tier the same way. The pricing page keeps the published lists instead of inventing a reconciled offer.

## Stripe Payment Links

Payments will later use Stripe Payment Links. Stripe is not connected yet, so no Payment Links exist.

Every membership buy control lives in **one file**: `js/store-config.js`.

Each offer currently looks like this:

```js
seeker: {
  name: "Seeker Tier",
  price: "$29/month",
  status: "coming-soon",
  stripePaymentLink: null
}
```

The UI shows a Stripe button only when **both** of these are true:

1. `stripePaymentLink` is a non-empty URL
2. `status` is `"available"`

Until then, each tier shows **Checkout coming soon** and a contact link. The site does not link to IONOS-hosted checkout.

### How to paste in a Stripe Payment Link

1. In the Stripe Dashboard, create a Payment Link for that membership.
2. Copy the full URL. It usually starts with `https://buy.stripe.com/`.
3. Open `js/store-config.js`.
4. Find the offer key: `seeker`, `pathfinder`, or `soul-mastery`.
5. Set `stripePaymentLink` to the copied URL, in quotes.
6. Change `status` from `"coming-soon"` to `"available"`.
7. Commit and push to `main`.

Do not put Stripe secret keys, restricted keys, or webhook secrets in this repository. This site has no server code.

## Booking

One-on-one sessions use the existing SimplyBook service:

`https://rsp3642895250.simplybook.it/v2/`

That URL is stored as `simplyBookUrl` in `js/store-config.js`. The Booking page always offers a plain link. The embedded calendar loads only after the visitor chooses Accept on the cookie banner.

## Contact and signup forms

`contactFormEndpoint` and `signupFormEndpoint` in `js/store-config.js` are `null`. Until an endpoint is set, the Contact page does not show a form that would fail silently. It shows the contact placeholders and a link to Booking.

When a form service is chosen, paste its form action URL into the matching endpoint and commit.

## Cookies and consent

- The site currently sets no non-essential cookies of its own.
- The banner offers Accept and Decline.
- The choice is stored in `localStorage` under `soul-path-consent`.
- The SimplyBook embed, and any future analytics, load only after Accept, through `SoulPathConsent.loadIfAccepted()` in `js/consent.js`.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## GitHub Pages deployment

A GitHub Actions workflow is in `.github/workflows/pages.yml`. It publishes the static files when `main` is updated.

**Loyal must enable Pages once** if the API cannot do it (repository admin):

1. Open the repository on GitHub: `aliciawade/evergreen-soul-path-academy`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. After the workflow on `main` succeeds, the site is at `https://aliciawade.github.io/evergreen-soul-path-academy/`.

Fallback if you prefer branch publishing instead of Actions: **Settings → Pages → Source → Deploy from a branch → `main` → `/` (root)**. This site is plain HTML, so either source works. Use only one source at a time.

`.nojekyll` is included so GitHub does not run Jekyll on the files.

Do **not** add a `CNAME` file yet. DNS for `soul-pathcoaching.com` still points at IONOS.

## Custom domain DNS (later)

When you are ready to leave IONOS and point the domain at GitHub Pages:

1. Enable Pages first (see above).
2. In **Settings → Pages → Custom domain**, enter `soul-pathcoaching.com` and save. Add the domain in GitHub **before** changing DNS, to reduce takeover risk.
3. At the DNS host, remove the IONOS website records that currently serve the domain.
4. Add the records below.
5. After DNS resolves, turn on **Enforce HTTPS**.

DNS changes can take up to 24 hours.

Use the GitHub Pages default host **`aliciawade.github.io`**. Do **not** include the repository name in the DNS target.

### Apex domain `soul-pathcoaching.com`

Create these `A` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

Optional IPv6 `AAAA` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `AAAA` | `@` | `2606:50c0:8000::153` |
| `AAAA` | `@` | `2606:50c0:8001::153` |
| `AAAA` | `@` | `2606:50c0:8002::153` |
| `AAAA` | `@` | `2606:50c0:8003::153` |

If the DNS host supports `ALIAS` or `ANAME` at the apex, you may point `@` to `aliciawade.github.io` instead of the `A` records.

### `www` subdomain

| Type | Host | Value |
| --- | --- | --- |
| `CNAME` | `www` | `aliciawade.github.io` |

GitHub recommends configuring both the apex and `www`. After both resolve, GitHub can redirect between them.

If Pages publishes **with the GitHub Actions workflow**, GitHub’s current documentation says a `CNAME` file is ignored and is not required. The custom domain must still be set in **Settings → Pages**.

Official reference: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## What this site does not do

- No backend
- No Stripe keys
- No analytics or tracking scripts
- No member portal
- No active checkout until Payment Links are added
- No `CNAME` file yet
- No raw IONOS backup files
