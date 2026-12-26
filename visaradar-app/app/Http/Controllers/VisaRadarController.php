<?php

namespace App\Http\Controllers;

use App\Data\Opportunities;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class VisaRadarController extends Controller
{
    public function index()
    {
        return response()->view('visaradar.index', [
            'opportunities' => Opportunities::all(),
        ])->header('Cache-Control', 'no-cache, must-revalidate');
    }

    public function show(string $slug)
    {
        $opportunity = Opportunities::find($slug);

        abort_if($opportunity === null, 404);

        return response()->view('visaradar.show', [
            'opportunity' => $opportunity,
            'opportunities' => Opportunities::all(),
        ])->header('Cache-Control', 'no-cache, must-revalidate');
    }

    public function image(Request $request, string $slug)
    {
        $opportunity = Opportunities::find($slug);
        abort_if($opportunity === null || empty($opportunity['image']), 404);
        // WebP inside pages for speed; JPEG only for og:image scrapers.
        // type=page serves the different article cover photo.
        $webpKey = $request->query('type') === 'page' ? 'image_page_webp' : 'image_webp';
        $jpgKey = $request->query('type') === 'page' ? 'image_page' : 'image';
        if ($request->query('format') !== 'jpg' && !empty($opportunity[$webpKey])) {
            $data = base64_decode(substr($opportunity[$webpKey], strlen('data:image/webp;base64,')));
            return response($data, 200, [
                'Content-Type' => 'image/webp',
                'Cache-Control' => 'public, max-age=604800',
            ]);
        }
        $data = base64_decode(substr($opportunity[$jpgKey] ?? $opportunity['image'], strlen('data:image/jpeg;base64,')));
        return response($data, 200, [
            'Content-Type' => 'image/jpeg',
            'Cache-Control' => 'public, max-age=604800',
        ]);
    }

    public function leadsList(Request $request)
    {
        // Rotated 2026-12-25: only the SHA-256 hash of the owner token is
        // stored here; the token itself lives outside the repo. A server
        // env var, when set, takes precedence.
        $provided = (string) $request->query('key', '');
        $envToken = (string) env('VISARADAR_LEADS_TOKEN', '');
        $ok = $envToken !== ''
            ? hash_equals($envToken, $provided)
            : hash_equals('647380fa3386b0857da047b3492c5d1b6800f3de294afa8d4ba631d0278583bf', hash('sha256', $provided));
        abort_unless($ok, 404);

        try {
            $leads = Lead::latest()->limit(200)->get(['email', 'mobile', 'opportunity_slug', 'created_at']);
        } catch (\Throwable $e) {
            $leads = collect();
        }

        $lines = $leads->map(fn ($l) => $l->created_at.' | '.$l->email.' | '.$l->mobile.' | '.$l->opportunity_slug);

        return response($lines->implode(chr(10)), 200, ['Content-Type' => 'text/plain; charset=utf-8']);
    }

    /**
     * Store a lead directly: email required, mobile optional.
     * There is no SMS provider connected yet, so no OTP code is promised
     * or sent. When a provider (Kavenegar, Melipayamak, ...) is wired up,
     * OTP verification can come back on top of this.
     */
    public function storeLead(Request $request)
    {
        $data = $request->validate([
            'mobile' => ['nullable', 'regex:/^09\d{9}$/'],
            'email' => ['required', 'email'],
            'opportunity_slug' => ['nullable', 'string'],
        ], [
            'mobile.regex' => 'شماره موبایل معتبر نیست.',
            'email.required' => 'ایمیل را وارد کنید.',
            'email.email' => 'ایمیل معتبر نیست.',
        ]);

        try {
            Lead::create([
                'mobile' => $data['mobile'] ?? '',
                'email' => $data['email'],
                'opportunity_slug' => $data['opportunity_slug'] ?? null,
                'source' => 'visaradar',
                'verified_at' => null,
            ]);
        } catch (\Throwable $e) {
            // Database may not be migrated yet in a fresh install; keep the
            // lead in the log so no signup is silently lost.
            Log::warning('VisaRadar lead (db unavailable)', [
                'mobile' => $data['mobile'] ?? null,
                'email' => $data['email'],
                'opportunity' => $data['opportunity_slug'] ?? null,
                'error' => $e->getMessage(),
            ]);
        }

        // Notify the owner about every new lead by email.
        try {
            config(['mail.default' => 'sendmail']);
            Mail::raw(
                "ایمیل: {$data['email']}\nموبایل: ".($data['mobile'] ?? '-')."\nفرصت: ".($data['opportunity_slug'] ?? '-'),
                function ($message) {
                    $message->from('noreply@aifreelancekit.com', 'VisaRadar')
                        ->to(env('VISARADAR_LEAD_EMAIL', 'zhiwar@aifreelancekit.com'))
                        ->subject('ثبت نام جدید در ویزا رادار');
                }
            );
        } catch (\Throwable $e) {
            Log::warning('VisaRadar lead email failed', ['error' => $e->getMessage()]);
        }

        // No session cookie behind the front controller, so render the
        // success state directly instead of flashing it to the session.
        return view('visaradar.index', [
            'opportunities' => Opportunities::all(),
            'lead_done' => true,
        ]);
    }
}
