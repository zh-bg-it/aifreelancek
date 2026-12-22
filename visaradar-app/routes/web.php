<?php

use App\Http\Controllers\VisaRadarController;
use Illuminate\Support\Facades\Route;

// VisaRadar landing page.
Route::get('/', [VisaRadarController::class, 'index'])->name('visaradar.index');
Route::get('/visaradar', [VisaRadarController::class, 'index']);

// One article page per opportunity (every card on the landing page links here).
Route::get('/opportunities/{slug}', [VisaRadarController::class, 'show'])->name('visaradar.article');

// Lead capture: mobile + email, then SMS OTP verification.
Route::post('/visaradar/lead/send-otp', [VisaRadarController::class, 'sendOtp'])->name('visaradar.lead.send-otp');
Route::post('/visaradar/lead/verify-otp', [VisaRadarController::class, 'verifyOtp'])->name('visaradar.lead.verify-otp');
