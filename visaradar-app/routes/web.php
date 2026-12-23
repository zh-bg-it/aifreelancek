<?php

use App\Http\Controllers\VisaRadarController;
use Illuminate\Support\Facades\Route;

// VisaRadar landing page.
Route::get('/', [VisaRadarController::class, 'index'])->name('visaradar.index');
Route::get('/visaradar', [VisaRadarController::class, 'index']);

// One article page per opportunity (every card on the landing page links here).
Route::get('/opportunities/{slug}', [VisaRadarController::class, 'show'])->name('visaradar.article');

// Lead capture: email (mobile optional). No SMS OTP until a real SMS
// provider is connected; the old send-otp route stays as an alias so
// already-open pages keep working.
Route::post('/visaradar/lead', [VisaRadarController::class, 'storeLead'])->name('visaradar.lead.store');
Route::post('/visaradar/lead/send-otp', [VisaRadarController::class, 'storeLead'])->name('visaradar.lead.send-otp');

// Owner-only lead list (token in query string).
Route::get('/visaradar/leads-list', [VisaRadarController::class, 'leadsList']);
