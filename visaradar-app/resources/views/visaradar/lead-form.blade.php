@if(session('lead_done'))
  <div class="ok">✅ کد تأیید شد؛ راهنمای مدارک به ایمیلت ارسال شد.</div>
@elseif(session('lead_step') === 'otp')
  <form class="lead" method="post" action="{{ route('visaradar.lead.verify-otp') }}">
    @csrf
    <h2>کد تأیید را وارد کن</h2>
    <p>کد ۵ رقمی پیامک‌شده به {{ session('lead_mobile') }} را وارد کن.</p>
    @error('otp')<div class="err">{{ $message }}</div>@enderror
    <label for="otp">کد تأیید</label>
    <input id="otp" name="otp" inputmode="numeric" placeholder="کد ۵ رقمی" required>
    <button type="submit">تأیید کد و دریافت راهنما</button>
  </form>
@else
  <form class="lead" id="lead" method="post" action="{{ route('visaradar.lead.send-otp') }}">
    @csrf
    @if($opportunitySlug ?? null)
      <input type="hidden" name="opportunity_slug" value="{{ $opportunitySlug }}">
    @endif
    <h2>راهنمای مدارک را بگیر</h2>
    <p>چک‌لیست مدارک هر فرصت را با یک کد تأیید پیامکی می‌فرستیم.</p>
    @error('mobile')<div class="err">{{ $message }}</div>@enderror
    @error('email')<div class="err">{{ $message }}</div>@enderror
    <label for="mobile">شماره موبایل</label>
    <input id="mobile" name="mobile" inputmode="tel" placeholder="09xxxxxxxxx" value="{{ old('mobile') }}" required>
    <label for="email">ایمیل</label>
    <input id="email" type="email" name="email" placeholder="you@email.com" value="{{ old('email') }}" required>
    <button type="submit">ارسال کد تأیید</button>
    <div class="note">صدور ویزا تضمینی نیست؛ راهنما فقط مدارک و مسیر درست را توضیح می‌دهد.</div>
  </form>
@endif

@if(session('status'))
  <div class="ok" style="max-width:520px;margin:12px auto 0">{{ session('status') }}</div>
@endif
