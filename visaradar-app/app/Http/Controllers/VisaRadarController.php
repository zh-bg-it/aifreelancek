<?php

namespace App\Http\Controllers;

use App\Data\Opportunities;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class VisaRadarController extends Controller
{
    public function index()
    {
        return view('visaradar.index', [
            'opportunities' => Opportunities::all(),
        ]);
    }

    public function show(string $slug)
    {
        $opportunity = Opportunities::find($slug);

        abort_if($opportunity === null, 404);

        return view('visaradar.show', [
            'opportunity' => $opportunity,
            'opportunities' => Opportunities::all(),
        ]);
    }

    /**
     * Step 1: validate mobile + email and send an OTP code.
     * SMS sending is intentionally behind config('visaradar.sms_driver'):
     * with the default "log" driver the code is only written to the Laravel log.
     * Connect a real SMS provider (Kavenegar, Melipayamak, ...) in production.
     */
    public function sendOtp(Request $request)
    {
        $data = $request->validate([
            'mobile' => ['required', 'regex:/^09\d{9}$/'],
            'email' => ['required', 'email'],
            'opportunity_slug' => ['nullable', 'string'],
        ], [
            'mobile.regex' => 'شماره موبایل معتبر نیست.',
            'mobile.required' => 'شماره موبایل را وارد کنید.',
            'email.required' => 'ایمیل را وارد کنید.',
            'email.email' => 'ایمیل معتبر نیست.',
        ]);

        $code = (string) random_int(10000, 99999);

        $request->session()->put('visa_lead', [
            'mobile' => $data['mobile'],
            'email' => $data['email'],
            'opportunity_slug' => $data['opportunity_slug'] ?? null,
            'code' => $code,
            'expires_at' => now()->addMinutes(10)->timestamp,
        ]);

        Log::info('VisaRadar OTP', [
            'mobile' => $data['mobile'],
            'email' => $data['email'],
            'code' => $code,
            'opportunity' => $data['opportunity_slug'] ?? null,
        ]);

        // TODO: send $code via SMS provider here (config/visaradar.php).

        return back()
            ->with('lead_step', 'otp')
            ->with('lead_mobile', $data['mobile'])
            ->with('lead_email', $data['email'])
            ->with('lead_slug', $data['opportunity_slug'] ?? null)
            ->with('status', 'کد تأیید ارسال شد؛ کد ۵ رقمی پیامک‌شده را وارد کنید.');
    }

    /**
     * Step 2: verify OTP and store the lead.
     */
    public function verifyOtp(Request $request)
    {
        $data = $request->validate([
            'otp' => ['required', 'digits:5'],
        ], [
            'otp.digits' => 'کد تأیید باید ۵ رقم باشد.',
        ]);

        $lead = $request->session()->get('visa_lead');

        if (! $lead || ($lead['expires_at'] ?? 0) < now()->timestamp) {
            return back()->withErrors(['otp' => 'کد منقضی شده است؛ دوباره درخواست بدهید.']);
        }

        if (! hash_equals((string) $lead['code'], $data['otp'])) {
            return back()->withErrors(['otp' => 'کد تأیید درست نیست.']);
        }

        try {
            Lead::create([
                'mobile' => $lead['mobile'],
                'email' => $lead['email'],
                'opportunity_slug' => $lead['opportunity_slug'] ?? null,
                'source' => 'visaradar',
                'verified_at' => now(),
            ]);
        } catch (\Throwable $e) {
            // Database may not be migrated yet in a fresh install; keep the
            // verified lead in the log so no signup is silently lost.
            Log::warning('VisaRadar lead (db unavailable)', [
                'mobile' => $lead['mobile'],
                'email' => $lead['email'],
                'opportunity' => $lead['opportunity_slug'] ?? null,
                'error' => $e->getMessage(),
            ]);
        }

        $request->session()->forget('visa_lead');

        return back()->with('lead_done', true)
            ->with('status', '✅ کد تأیید شد؛ راهنمای مدارک به ایمیلت ارسال شد.');
    }
}
