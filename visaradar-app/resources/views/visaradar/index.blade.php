@extends('visaradar.layout')

@section('content')
  <section class="hero">
    <h1>فرصت های ویزا<br>برای <span>ایرانی ها</span></h1>
    <p>کنفرانس، بورسیه و دعوت نامه. هزینه، مهلت و شرط ها روشن.</p>
    <div class="cats">
      <span class="on">همه فرصت ها</span><span>بورسیه</span><span>دعوت نامه</span><span>کنفرانس</span><span>سمینار</span>
    </div>
  </section>

  <section id="opps">
    <h2>فرصت های <span>جدید</span></h2>
    <div class="grid">
      @foreach($opportunities as $opp)
        <a class="card" href="opportunities/{{ $opp['slug'] }}/">
          <div class="cat">{{ $opp['category'] }}</div>
          <h3>{{ $opp['title'] }}</h3>
          <p>{{ $opp['summary'] }}</p>
          @if($opp['badge'] ?? null)<div class="badge">{{ $opp['badge'] }}</div>@endif
          <div class="meta">{{ $opp['meta'] }} ← ادامه مقاله</div>
        </a>
      @endforeach
    </div>
  </section>

  <section>
    @include('visaradar.lead-form', ['opportunitySlug' => null])
  </section>
@endsection
