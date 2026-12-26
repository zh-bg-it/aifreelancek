@extends('visaradar.layout')

@section('content')
  <section class="hero">
    <h1>فرصت های ویزا <br>برای <span>ایرانی ها</span></h1>
    <p>کنفرانس، بورسیه و دعوت نامه. هزینه، مهلت و شرط ها روشن.</p>
    <div class="cats" role="group" aria-label="فیلتر دسته بندی">
      <button type="button" class="on" data-filter="all" aria-pressed="true">همه فرصت ها</button><button type="button" data-filter="بورسیه" aria-pressed="false">بورسیه</button><button type="button" data-filter="دعوت نامه" aria-pressed="false">دعوت نامه</button><button type="button" data-filter="کنفرانس" aria-pressed="false">کنفرانس</button><button type="button" data-filter="سمینار" aria-pressed="false">سمینار</button>
    </div>
  </section>

  <section id="opps">
    <h2>فرصت های <span>جدید</span></h2>
    <div class="grid" id="oppGrid">
      @foreach($opportunities as $opp)
        <a class="card" data-category="{{ trim(explode('·', $opp['category'])[0]) }}" href="opportunities/{{ $opp['slug'] }}/">
          @if($opp['image'] ?? null)<img class="cardimg" src="/visaradar/index.php?path=image/{{ $opp['slug'] }}&v=3" alt="{{ $opp['image_alt'] ?? $opp['title'] }}" loading="lazy">@endif
          <div class="cat">{{ $opp['category'] }}</div>
          <h3>{{ $opp['title'] }}</h3>
          <p>{{ $opp['summary'] }}</p>
          @if($opp['badge'] ?? null)<div class="badge">{{ $opp['badge'] }}</div>@endif
          <div class="meta">{{ $opp['meta'] }} ← ادامه مقاله</div>
        </a>
      @endforeach
    </div>
    <p id="oppEmpty" hidden>در این دسته هنوز فرصتی نیست.</p>
  </section>

  <section>
    @include('visaradar.lead-form', ['opportunitySlug' => null])
  </section>

  <script>
  (function () {
    var buttons = document.querySelectorAll('.cats button[data-filter]');
    var cards = document.querySelectorAll('#oppGrid .card[data-category]');
    var empty = document.getElementById('oppEmpty');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('on', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var shown = 0;
        cards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.style.display = match ? '' : 'none';
          if (match) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  })();
  </script>
@endsection
