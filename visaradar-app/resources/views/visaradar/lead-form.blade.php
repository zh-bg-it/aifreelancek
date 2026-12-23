@if(session('lead_done') || ($lead_done ?? false))
  <div class="ok">درخواست شما ثبت شد. راهنمای مدارک به ایمیل شما فرستاده می شود.</div>
@else
  <form class="lead" id="lead" method="post" action="index.php?path=visaradar/lead">
    @csrf
    @if($opportunitySlug ?? null)
      <input type="hidden" name="opportunity_slug" value="{{ $opportunitySlug }}">
    @endif
    <h2>راهنمای مدارک را بگیر</h2>
    <p>ایمیل را بگذار تا چک لیست مدارک هر فرصت برایت فرستاده شود. شماره موبایل اختیاری است.</p>
    @error('email')<div class="err">{{ $message }}</div>@enderror
    @error('mobile')<div class="err">{{ $message }}</div>@enderror
    <label for="email">ایمیل</label>
    <input id="email" name="email" type="email" placeholder="you@email.com" value="{{ old('email') }}" required>
    <label for="mobile">شماره موبایل (اختیاری)</label>
    <input id="mobile" name="mobile" inputmode="tel" pattern="09[0-9]{9}" title="شماره موبایل با 09 شروع می شود و 11 رقم است" placeholder="09xxxxxxxxx" value="{{ old('mobile') }}">
    <button type="submit">ثبت درخواست راهنما</button>
    <div class="note">صدور ویزا تضمینی نیست. راهنما فقط مدارک و مسیر درست را توضیح می دهد.</div>
  </form>
@endif

@if(session('status') && !session('lead_done'))
  <div class="ok" style="max-width:520px;margin:12px auto 0">{{ session('status') }}</div>
@endif
