# VisaRadar — ویزا رادار

Laravel application for introducing visa opportunities for Iranians:
scholarships, conference/seminar invitation letters and international events.

Every opportunity card on the landing page opens its own article page:

- `GET /` — VisaRadar landing page (all opportunity cards)
- `GET /opportunities/{slug}` — article page per opportunity
  (e.g. `/opportunities/wordcamp-europe-2027-malaga`)
- `POST /visaradar/lead` — email (mobile optional), stores the lead directly.
  No OTP is promised or sent until a real SMS provider is connected;
  the old `send-otp` route stays as an alias to the same handler.

Article content lives in `app/Data/Opportunities.php` — add a new entry
there and it automatically appears as a card + article page. No database
seed needed for articles.

## Run locally

Requirements: PHP 8.2+, Composer 2.

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate   # creates the leads table (SQLite works: set DB_CONNECTION=sqlite)
php artisan serve
```

Then open http://127.0.0.1:8000 — or http://127.0.0.1:8000/visaradar

## Deploy (production)

1. Point the web server document root to `public/`.
2. `composer install --no-dev --optimize-autoloader`
3. `cp .env.example .env`, set `APP_URL`, database credentials, then
   `php artisan key:generate && php artisan migrate --force`
4. Make sure `storage/` and `bootstrap/cache/` are writable by the web user.

## Lead form — no SMS yet

There is no SMS provider connected, so the form does not ask for or send
an OTP code. It stores the lead (email required, mobile optional) and
tells the user the guide will be emailed. When a provider
(Kavenegar / Melipayamak / etc.) is connected, OTP verification can be
added on top of `VisaRadarController@storeLead`.

Leads are stored in the `leads` table
(`App\Models\Lead`, migration `2026_12_22_000001_create_leads_table`).

## Clean URLs on the production host

The host nginx does not route `/visaradar/` or
`/visaradar/opportunities/{slug}/` to `index.php`. `deploy/prepare.sh`
therefore writes static redirect shims for those URLs plus
`visaradar/sitemap.xml` with the clean URLs on every deploy. Pages carry
canonical and Open Graph tags pointing at the clean URLs.
