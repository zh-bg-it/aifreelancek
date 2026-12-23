@extends('visaradar.layout')

@section('title', $opportunity['title'] . ' | ویزا رادار')
@section('meta_description', $opportunity['summary'])
@section('canonical', 'https://aifreelancekit.com/visaradar/opportunities/' . $opportunity['slug'] . '/')

@section('content')
  <section>
    <a class="back" href="{{ route('visaradar.index') }}#opps">← همه فرصت های ویزا</a>
    <article class="article" style="margin-top:14px">
      <div style="color:var(--y);font-weight:bold;font-size:13px">{{ $opportunity['category'] }}</div>
      <h1>{{ $opportunity['title'] }}</h1>
      <div class="meta">{{ $opportunity['meta'] }}</div>

      @foreach(array_slice($opportunity['sections'], 0, -1) as $section)
        <h2>{{ $section['heading'] }}</h2>
        @foreach(preg_split("/\n\s*\n/", $section['body']) as $paragraph)
          <p>{{ trim($paragraph) }}</p>
        @endforeach
      @endforeach

      <div class="locked">
        <h2>{{ end($opportunity['sections'])['heading'] }}</h2>
        <p>قدم ها، مدارک کامل و لینک رسمی را بعد از ثبت ایمیل برایت می فرستیم و راهنمایی می کنیم.</p>
        <a class="lockbtn" href="#lead">ایمیل را بگذار و بگیر</a>
      </div>
    </article>
  </section>

  <section>
    @include('visaradar.lead-form', ['opportunitySlug' => $opportunity['slug']])
  </section>

  <section>
    <h2>فرصت های <span>دیگر</span></h2>
    <div class="grid">
      @foreach($opportunities as $opp)
        @if($opp['slug'] !== $opportunity['slug'])
          <a class="card" href="opportunities/{{ $opp['slug'] }}/">
            <div class="cat">{{ $opp['category'] }}</div>
            <h3>{{ $opp['title'] }}</h3>
            <p>{{ $opp['summary'] }}</p>
          </a>
        @endif
      @endforeach
    </div>
  </section>
@endsection
