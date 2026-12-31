# Evergreen Soul-Path Academy

A new static website for Evergreen Spiritual Soul-Path Coaching Academy, a soul-path coaching practice of Loyal Jonez (legal and business name: Alicia L. Wade, sole proprietor, Washington State).

This is a fresh design, not a copy of the old IONOS WordPress layout. It keeps the published prices, the journal post and its URL, and the old paths where they still help.

Expected GitHub Pages URL after Pages is enabled:

**https://aliciawade.github.io/evergreen-soul-path-academy/**

Owned domain, with no `CNAME` file yet:

**https://soul-pathcoaching.com/**

Relative paths are used so the site works on both addresses.

## Pages

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| Coaching | `/services/` |
| Memberships | `/pricing/` |
| Booking | `/booking/` |
| About | `/about/` |
| Contact | `/contact/` |
| Journal | `/blog/` |
| Beginner practice guide | `/daily-spiritual-practice-for-beginners/` |
| Spiritual Wellness | `/category/spiritual-wellness/` |
| Privacy, Terms, Disclaimer, Cookies | `/legal/` |

## Config

All outbound links live in `js/store-config.js`.

- Membership Stripe Payment Links are unset. Each tier shows checkout coming soon.
- `bookingUrl` is `null`. Booking buttons say **Request a session** and go to Contact. The old SimplyBook page is not linked.
- Contact and signup endpoints are unset, so the site does not show a form that would fail silently.
- Workbook links point at the live Whop product pages.

## Placeholders

- `[BUSINESS CONTACT EMAIL]`
- `[BUSINESS MAILING ADDRESS]`

## Legal

Privacy, Terms, Disclaimer, and Cookies are templates for attorney review, not legal advice.

## Local preview

```bash
python3 -m http.server 8080
```

## GitHub Pages

The workflow is `.github/workflows/pages.yml`. Enable Pages with Source set to GitHub Actions if it is not already on.

Do not add a `CNAME` file until DNS is ready. DNS notes for later:

| Type | Host | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `aliciawade.github.io` |

Optional `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

Add the custom domain in Settings → Pages before changing DNS.
