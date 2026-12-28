<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>@yield('title', 'ویزا رادار | کنفرانس، بورسیه، دعوت نامه، سمینار')</title>
<meta name="description" content="@yield('meta_description', 'ویزا رادار؛ معرفی فرصت های ویزا برای ایرانی ها: کنفرانس، بورسیه و دعوت نامه. هزینه، مهلت و شرط ها روشن.')">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="canonical" href="@yield('canonical', 'https://aifreelancekit.com/visaradar/')">
<meta property="og:type" content="website">
<meta property="og:locale" content="fa_IR">
<meta property="og:site_name" content="ویزا رادار">
<meta property="og:title" content="@yield('title', 'ویزا رادار | کنفرانس، بورسیه، دعوت نامه، سمینار')">
<meta property="og:description" content="@yield('meta_description', 'ویزا رادار؛ معرفی فرصت های ویزا برای ایرانی ها: کنفرانس، بورسیه و دعوت نامه. هزینه، مهلت و شرط ها روشن.')">
<meta property="og:url" content="@yield('canonical', 'https://aifreelancekit.com/visaradar/')">
<meta property="og:image" content="@yield('og_image', 'https://aifreelancekit.com/visaradar/index.php?path=image/wordcamp-europe-2027-malaga&format=jpg')">
<meta property="og:image:alt" content="@yield('og_image_alt', 'ویزا رادار، فرصت های ویزا برای ایرانی ها')">
<meta property="og:image:width" content="1080">
<meta property="og:image:height" content="810">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="@yield('title', 'ویزا رادار | کنفرانس، بورسیه، دعوت نامه، سمینار')">
<meta name="twitter:description" content="@yield('meta_description', 'ویزا رادار؛ معرفی فرصت های ویزا برای ایرانی ها')">
<meta name="twitter:image" content="@yield('og_image', 'https://aifreelancekit.com/visaradar/index.php?path=image/wordcamp-europe-2027-malaga&format=jpg')">
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>
  :root{ --y:#ffd500; --bg:#0a0a0a; --card:#141414; --line:#2a2a2a; --txt:#f5f5f0; --mut:#9a9a8f; }
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--txt);font-family:Vazirmatn,Tahoma,Arial,sans-serif;line-height:1.85}
  a{color:inherit;text-decoration:none}
  .wrap{max-width:920px;margin:0 auto;padding:0 20px}
  header{border-bottom:1px solid var(--line)}
  .hd{display:flex;align-items:center;justify-content:space-between;padding:16px 0}
  .logo{font-weight:900;font-size:20px;display:flex;align-items:center;gap:9px}
  .mark{width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#ffd500 0 18%,transparent 19%),conic-gradient(from 20deg,rgba(255,213,0,.85),transparent 28%);border:2px solid var(--y);flex:none}
  .logo span{color:var(--y)}
  .hd nav{font-size:14px;color:var(--mut)}
  .hd nav a{margin-right:18px}
  .hd nav a:hover{color:var(--y)}
  .hero{padding:64px 0 36px;text-align:center;background:radial-gradient(520px 240px at 50% 0,rgba(255,213,0,.14),transparent 70%)}
  .hero h1{font-size:clamp(28px,5vw,44px);margin:0 0 12px;line-height:1.5}
  .hero h1 span{color:var(--y)}
  .hero p{color:var(--mut);max-width:560px;margin:0 auto}
  .cats{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:22px}
  .cats button{width:auto;margin:0;background:none;font:inherit;border:1px solid var(--line);border-radius:999px;padding:4px 14px;font-size:13px;color:var(--mut);cursor:pointer}
  .cats button.on{background:var(--y);border-color:var(--y);color:#000;font-weight:bold}
  section{padding:22px 0}
  h2{font-size:20px;margin:0 0 16px}
  h2 span{color:var(--y)}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
  .card{background:linear-gradient(180deg,#181818,#121212);border:1px solid var(--line);border-radius:16px;padding:22px;display:block;transition:.2s}
  .badge{display:inline-block;background:var(--y);color:#000;font-size:12px;font-weight:800;border-radius:999px;padding:2px 12px;margin-top:12px}
  .card:hover{border-color:var(--y);transform:translateY(-3px)}
  .card .cat{font-size:12px;color:var(--y);font-weight:bold}
  .card h3{margin:8px 0 6px;font-size:17px;line-height:1.7}
  .card p{margin:0;color:var(--mut);font-size:14px;text-align:right;word-spacing:normal;line-height:1.9}
  .card .meta{margin-top:12px;font-size:12px;color:#777}
  .cardimg{display:block;width:calc(100% + 44px);max-width:none;height:230px;object-fit:cover;object-position:center;margin:-22px -22px 16px;border-radius:16px 16px 0 0}
  .article .cover{display:block;width:100%;max-width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;object-position:center;border-radius:12px;margin:0 0 20px;background:#000}
  .lead{max-width:520px;margin:10px auto 0;background:var(--card);border:1px solid var(--line);border-top:3px solid var(--y);border-radius:14px;padding:24px}
  .lead h2{margin-bottom:4px}
  .lead p{color:var(--mut);font-size:13px;margin:0 0 14px}
  label{display:block;font-size:13px;margin:12px 0 4px}
  input{width:100%;padding:12px;border-radius:10px;border:1px solid #333;background:#000;color:#fff;font-size:15px}
  input:focus{outline:2px solid var(--y)}
  button{width:100%;margin-top:16px;background:var(--y);color:#000;border:0;padding:12px;border-radius:999px;font-weight:bold;font-size:15px;cursor:pointer}
  .note{font-size:11px;color:#777;text-align:center;margin-top:10px}
  .ok{background:#151500;border:1px dashed var(--y);border-radius:10px;padding:10px;margin-top:12px;font-size:13px}
  .err{background:#200d0d;border:1px dashed #a33;border-radius:10px;padding:10px;margin-top:12px;font-size:13px;color:#f2b8b8}
  .article{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:26px}
  .article h1{font-size:26px;margin:0 0 6px;line-height:1.6}
  .article .meta{color:var(--mut);font-size:13px;margin-bottom:18px}
  .article h2{font-size:18px;margin:24px 0 8px;color:var(--y)}
  .article p{color:#ddd6c8;margin:0 0 14px;white-space:pre-line;text-align:right;word-spacing:normal;letter-spacing:normal;line-height:2.05;font-size:16px}
  .back{color:var(--y);font-size:14px}
  .locked{border:1px dashed var(--y);border-radius:14px;padding:20px;margin-top:24px;text-align:center}
  .locked p{color:var(--mut)}
  .lockbtn{display:inline-block;background:var(--y);color:#000;font-weight:800;border-radius:999px;padding:10px 26px;margin-top:8px}
  footer{border-top:1px solid var(--line);margin-top:52px;padding:20px 0 30px;color:var(--mut);font-size:13px;text-align:center}
  footer b{color:var(--txt)}
  @media (max-width:640px){.wrap{padding:0 14px}.article{padding:20px 16px}.article h1{font-size:23px}.card{padding:18px}.cardimg{width:calc(100% + 36px);margin:-18px -18px 14px;height:200px}}
</style>
</head>
<body>
<header><div class="wrap hd">
  <a class="logo" href="{{ route('visaradar.index') }}"><i class="mark"></i>ویزا<span>رادار</span></a>
  <nav>
    <a href="{{ route('visaradar.index') }}#opps">فرصت ها</a>
    <a href="{{ route('visaradar.index') }}#lead">ثبت نام</a>
  </nav>
</div></header>

<main class="wrap">
@yield('content')
</main>

<footer>
  <div class="wrap"><b>ویزا رادار</b>، کنفرانس، بورسیه، دعوت نامه، سمینار</div>
</footer>
</body>
</html>
