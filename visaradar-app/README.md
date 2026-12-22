# VisaRadar — ویزا رادار

Laravel application for introducing visa opportunities for Iranians:
scholarships, conference/seminar invitation letters and international events.

Every opportunity card on the landing page opens its own article page:

- `GET /` — VisaRadar landing page (all opportunity cards)
- `GET /opportunities/{slug}` — article page per opportunity
  (e.g. `/opportunities/wordcamp-europe-2027-malaga`)
- `POST /visaradar/lead/send-otp` — mobile + email, sends a 5-digit OTP
- `POST /visaradar/lead/verify-otp` — verifies OTP and stores the lead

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

## SMS OTP — important

OTP codes are currently only written to the Laravel log
(`Log::info('VisaRadar OTP', ...)` in `VisaRadarController@sendOtp`).
Before real users can receive codes, connect an SMS provider
(Kavenegar / Melipayamak / etc.) in that method. Until then the flow is
for testing only — a code will not reach the user's phone.

Verified leads are stored in the `leads` table
(`App\Models\Lead`, migration `2026_12_22_000001_create_leads_table`).
