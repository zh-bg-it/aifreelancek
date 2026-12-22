@extends('visaradar.layout')

@section('content')
  <section class="hero">
    <h1>فرصت‌های ویزا<br>برای <span>ایرانی‌ها</span></h1>
    <p>بورسیه، دعوتنامه کنفرانس و سمینار، و ایونت‌هایی که مسیر سفر قانونی را باز می‌کنند. معرفی همه فرصت‌ها رایگان است.</p>
    <div class="cats">
      <span class="on">همه فرصت‌ها</span><span>بورسیه</span><span>دعوتنامه</span><span>کنفرانس</span><span>سمینار</span>
    </div>
  </section>

  <section id="opps">
    <h2>فرصت‌های <span>جدید</span></h2>
    <div class="grid">
      @foreach($opportunities as $opp)
        <a class="card" href="index.php?path=opportunities/{{ $opp['slug'] }}">
          <div class="cat">{{ $opp['category'] }}</div>
          <h3>{{ $opp['title'] }}</h3>
          <p>{{ $opp['summary'] }}</p>
          <div class="meta">{{ $opp['meta'] }} ← ادامه مقاله</div>
        </a>
      @endforeach
    </div>
  </section>

  <section>
    @include('visaradar.lead-form', ['opportunitySlug' => null])
  </section>
@endsection
