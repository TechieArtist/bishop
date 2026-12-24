(function () {
  var RULES = [
    // ----- all pages -----
    { sel: '.navigation-items a', ja: ['ホーム', 'プロフィール', 'お問い合わせ', 'カノン', '本', 'ショップ'] },
    { sel: 'header .brand', ja: ['エヴァン・バトラー'] },
    { sel: '.site-footer p', ja: ['©2026 Evan Butler<br>ブルックリン、ニューヨーク'] },

    // ----- home -----
    { sel: '.home .content p', ja: [
      'エヴァン・バトラーはニューヨークを拠点とする美術家と作家である。',
      '私の絵は、家から離れているとき、夜が私の人生の音を増幅するように感じられる場所でこそ、最も良いものになると思う。',
      'そのカモメは、ハイになるためなら何でもする。紫陽花を吸うことさえも。'
    ] },
    { sel: '.home .content a', ja: ['詳しく見る', '詳しく見る', '詳しく見る'] },

    // ----- about -----
    { sel: '.about-box h1', ja: ['プロフィール'] },
    { sel: '.bio-meta', ja: ['2002年生まれ<br>ニューヨーク、ブルックリン'] },
    { sel: '.about-box p:not(.bio-meta)', ja: [
      'エヴァン・バトラーは美術家と作家である。美術の正規教育を受けることなく、複数のメディアにまたがる学際的な制作活動を築いてきた。',
      '2022年後半、バトラーは伝統的な絵画技法とデジタルの絵画技法の両方を用いるアーティストとして登場した。2023年を通じて制作を3Dデザインへと広げ、未完成のゲームと、のちに2026年に完成した実験的な短編映画（Untitled）を手がけた。',
      '2023年の夏、バトラーはアニメーション短編映画の制作に着手したが、未完のままとなった。同じ時期に、初期の主要作品のひとつである《Untitled (2023)》を制作した。',
      '2024年初頭、バトラーの制作は、概念的にも技術的にも人工知能を枠組みとする方向へ移り、芸術と学術の両面における軌跡を方向づけた。東アジアに影響を受けたコンセプトアートを制作する傍ら、東京工業大学のAIシステム講座に入学する以前から、生成メディアとしてのAIに取り組んでいた。',
      '2024年末にかけて、バトラーの作品は暴力的なイメージや困窮した都市環境の描写へと次第に傾いていった。その後、不安定な生活状況のもとニュージャージーへ移り住み、制作活動を中断した。',
      '2026年6月、バトラーは初の個展『Propitiation』の制作に着手した。現在はアーカイブされている。現在の作品では、文章と視覚表現が対をなし、どちらも他方の挿絵にはならない。'
    ] },

    // ----- contact -----
    { sel: '.contact-box h1', ja: ['お問い合わせ'] },
    { sel: '.contact-place', ja: ['ブルックリン、ニューヨーク'] },

    // ----- about: CV -----
    { sel: '.cv-title', ja: ['略歴'] },
    { sel: '.cv-heading', ja: ['学歴', '個展', '主な作品', '本'] },
    { sel: '.cv-list li', ja: [
      '<span class="cv-year"></span><span class="cv-text">独学</span>',
      '<span class="cv-year">2024</span><span class="cv-text">東京工業大学 AIシステム講座</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Propitiation</em>（アーカイブされたオンライン展覧会）、evanatelier.com</span>',
      '<span class="cv-year">2023</span><span class="cv-text"><em>Untitled</em> — デジタルアート</span>',
      '<span class="cv-year">2025</span><span class="cv-text"><em>Breaking (割れる)</em> — デジタルアート · 映像</span>',
      '<span class="cv-year">2025</span><span class="cv-text"><em>Tanpeki (丹碧)</em> — デジタルアート</span>',
      '<span class="cv-year">2025</span><span class="cv-text"><em>Untitled</em> — 3Dアニメーション · ミクストメディア映像</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Dante\'s Inferno</em> — デジタルアート · 映像</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Hungry Gull and the Water Vessel</em> — デジタルアート · アニメーション</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Venus\'s Cycle</em> — AIアニメーション · 映像</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Vagabond</em> — AIアニメーション · 3Dアニメーション · クレヨン</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>金色のスカートの女性</em> — デジタルアート、3Dアート</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Untitled</em> — デジタルアート、コラージュ、AIトラッキングモデル</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>Isometric Innards of Man</em> — デジタルアート、3Dアニメーション、コラージュ</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>ベイビー、目を閉じて</em> — 公開中</span>',
      '<span class="cv-year">2026</span><span class="cv-text"><em>俳句と詩</em> — 継続中</span>',
      '<span class="cv-year">2027</span><span class="cv-text"><em>The Model（麗人）</em> — 執筆中</span>',
      '<span class="cv-year"></span><span class="cv-text"><em>Gangster（身請け）</em> — 執筆中</span>'
    ] },
    { sel: '.cv-download', ja: ['略歴をダウンロード（PDF）'] },

    // ----- exhibition -----
    { sel: '.exhibition-page .commentary-label', ja: ['Propitiation · オンライン展覧会 · 2026年 — アーカイブ'] },
    { sel: '.exhibition-page .chapter-tag', ja: ['はじめに', '第一章', '第二章', '第三章'] },
    { sel: '.exhibition-page .chapter-title', ja: ['新時代', 'インターネットの人々', '爆弾', '地獄'] },
    { sel: '.exhibition-page .chapter-body', ja: [
      '『<em>Propitiation</em>』を制作するにあたり、私はひとつの単純な考えを示したかった。デジタルアートとは、コンピューターで作られた芸術にとどまらず、それ自身の固有の精神を持つものだということだ。描くことに伴う触覚的な感触が失われることで、この身体的な経験は精神的な経験へと変容し、思考がかたちを成していく。私はこれを、現状に異議を唱える新たな思考の枠組みへの入り口と捉えている。本展で展示される作品は販売しない。',
      '集合的記憶に深く刻み込まれたイメージ。その複製は、描かれた人物その人よりも身近なものとなっている。',
      '世界が嘘をつくとき、誰が真実を語り続けるのか。爆弾は一つの場所だけに落とされたのではない。私たち全員の上に落とされたのだ。',
      '私たちが人生の中でつくり上げるペルソナについて、何を理解すべきなのか。革命家は、自らの生きる社会を曲げるべきか、それとも自分自身を曲げるべきか。人々が革命を必要としているのか、それとも革命家のほうが革命を必要としているのか。'
    ] },
    { sel: '.exhibition-page .hero-meta-item', ja: ['8作品', '3章', '1本の映画', '作品は販売しません'] },
    { sel: '.exhibition-page .hero-meta .enter', ja: ['展覧会に入る'] },
    { sel: '.exhibition-page .rail .rl', ja: ['プロローグ', 'インターネットの人々', '爆弾', '地獄', 'スペシャルムービー'] },
    { sel: '.exhibition-page .special-movie-content h2', ja: ['展覧会<br>スペシャルムービー'] },
    { sel: '.exhibition-page .film-kicker', ja: ['コーダ'] },
    { sel: '.exhibition-page .film .play-big small', ja: ['映画を再生'] },
    { sel: '.exhibition-page .end-mark', ja: ['終'] },
    { sel: '.exhibition-page .art-info p', ja: [
      'デジタルアート · 2023',
      'デジタルアート · 映像 · 2025',
      'デジタルアート · 映像 · 2026',
      'デジタルアート · アニメーション · 2026',
      'デジタルアート · 2025',
      '3Dアニメーション · ミクストメディア映像 · 2025',
      'AIアニメーション · 映像 · 2026',
      'AIアニメーション · 3Dアニメーション · クレヨン · 2026'
    ] },

    // ----- V pages (page-scoped: each rule matches exactly one page) -----
    // books.html
    { sel: '.page-books .volumes-intro', ja: ['本'] },
    { sel: '.page-books .volumes-signup-line', ja: ['新しい本を、メールで。'] },
    // selected-works.html (Canon page; URL unchanged)
    { sel: '.page-selected-works .poster-content h1', ja: ['カノン'] },
    { sel: '.page-selected-works .art-info h2', ja: ['金色のスカートの女性', '無題、2023年', 'Breaking（割れる）', '無題、2026年', '人間の等景な内臓'] },
    { sel: '.page-selected-works .art-info p:not(.work-view)', ja: [
      '2026年',
      'デジタルアート、3Dアート — ハーネミューレ・フォトラグ 308gsmにアーカイバル顔料プリント、8 × 9.5インチ、額装 20 × 24インチ',
      'エディション1点 · $7,000',
      '<a href="inquiry?work=The%20Woman%20in%20the%20Gold%20Skirt&type=Acquisition">お問い合わせ</a>',
      '完了：29.08.2023、午前8:17、東京',
      'デジタルアート — キャンソン・インフィニティ・ラグ・フォトグラフィック 310gsmにアーカイバル顔料プリント、13 × 17インチ、額装 20 × 24インチ',
      'エディション1点 · $7,000',
      '<a href="inquiry?work=Untitled%2C%202023&type=Acquisition">お問い合わせ</a>',
      '2025年',
      'デジタルアート — モアブ・エントラーダ・ラグ・ブライト 300gsmにアーカイバル顔料プリント、17 × 12インチ、額装 24 × 20インチ',
      'エディション1点 · $7,000',
      '<a href="inquiry?work=Breaking&type=Acquisition">お問い合わせ</a>',
      '完了：04.10.2026、午後9:58、ニュージャージー',
      'デジタルアート、コラージュ、AIトラッキングモデル — シングルチャンネル・ビデオ、0:08、無音',
      'エディション1点 · $7,000',
      '<a href="inquiry?work=Untitled%2C%202026&type=Acquisition">お問い合わせ</a>',
      '完了：30.09.2026、午前5:38、ニュージャージー',
      'デジタルアート、3Dアニメーション、コラージュ — ハーネミューレ・ミュージアム・エッチング 350gsmにアーカイバル顔料プリント、額装 20 × 24インチ',
      'エディション1点 · $7,000',
      '映像は作家が保持しています。',
      '<a href="inquiry?work=Isometric&type=Acquisition">お問い合わせ</a>'
    ] },
    { sel: '.page-selected-works .book-label', ja: ['付随アートブック', '付随アートブック', '付随アートブック'] },
    { sel: '.page-selected-works .book-purchase a', ja: ['購入する', '購入する', '購入する'] },
    { sel: '.page-selected-works .book-title', ja: ['<em>Vermillion</em>', '<em>The Price of Life</em>', '<em>人間の等景な内臓</em>'] },
    { sel: '.page-selected-works .closing-note', ja: ['静止画作品はそれぞれ、ファイル本来のサイズのアーカイバル顔料プリントです。アップスケールもAIによる拡大も行いません。額装は20 × 24インチ（Breakingは24 × 20インチ）で、差はマットが埋めます。その他の作品は、ギャラリーと真剣なコレクターの方にリクエストに応じてお見せします。各作品には、最終書き出しの分まで日付が記されています。'] },
    { sel: '.page-selected-works .closing-enquiry', ja: ['<a href="inquiry?type=Portfolio">ポートフォリオをリクエスト</a><br>展覧会、貸出、購入に関するお問い合わせ<br><a href="mailto:work@evanatelier.com">work@evanatelier.com</a>'] },
    // volume/wiki page labels, tags, titles (names stay, words translate)
    { sel: '.page-shop .commentary-label-text', ja: [' · ショップ'] },
    { sel: '.page-shop .chapter-tag', ja: ['ショップ'] },
    { sel: '.page-shop .chapter-title', ja: ['ショップ'] },
    // volume intro (Pierrot title stays as-is)
    { sel: '.page-volume4 .chapter-body', ja: ['Pierrot — それ自体がひとつの章である。'] },
    // artwork medium lines (artwork titles stay)
    { sel: '.page-volume4 .art-info p', ja: ['デジタルアート · 2023', 'デジタルアート · 2023', 'デジタルアート · 2023'] },


  ];

  var TITLES = {
    'Evan Butler — Contemporary Artist': 'エヴァン・バトラー — 現代美術家',
    'Evan Butler — Artist and Writer': 'エヴァン・バトラー — 美術家と作家',
    'About Evan Butler': 'エヴァン・バトラー | プロフィール',
    'The Atelier/Propitiation — Evan Butler': 'The Atelier/Propitiation — エヴァン・バトラー',
    'Propitiation (Archived) — Evan Butler': 'Propitiation（アーカイブ）— エヴァン・バトラー',
    'Contact — Evan Butler': 'お問い合わせ — エヴァン・バトラー',
    'Books — Evan Butler': '本 — エヴァン・バトラー',
    'Canon — Evan Butler': 'カノン — エヴァン・バトラー',
    'Baby, close your eyes · Evan Butler': 'ベイビー、目を閉じて · エヴァン・バトラー',
    'The Model · Evan Butler': '麗人 · エヴァン・バトラー',
    'Gangster · Evan Butler': '身請け · エヴァン・バトラー',
    'Starvation · Evan Butler': 'Starvation · エヴァン・バトラー',
    'Haiku and Poems · Evan Butler': '俳句と詩 · エヴァン・バトラー',
    'Pierrot · Evan Butler': 'Pierrot · エヴァン・バトラー'
  };

  var items = [];
  RULES.forEach(function (rule) {
    var els = document.querySelectorAll(rule.sel);
    if (!els.length) return;
    if (els.length !== rule.ja.length) {
      console.warn('[lang] ' + rule.sel + ': found ' + els.length + ' elements but ' + rule.ja.length + ' translations. Skipped.');
      return;
    }
    els.forEach(function (el, i) {
      if (rule.ja[i] == null) return;
      items.push({ el: el, en: el.innerHTML, ja: rule.ja[i] });
    });
  });

  var origTitle = document.title;

  var style = document.createElement('style');
  style.textContent =
    '.lang-toggle{margin-left:auto;margin-right:18px;background:none;border:none;color:#fff;font:inherit;font-size:1em;font-weight:500;letter-spacing:1px;cursor:pointer;padding:6px 4px;transition:opacity .3s}' +
    '.lang-toggle:hover{opacity:.7}' +
    'html[lang="ja"] body:not(.storefront):not(.research) :not(i){font-family:"Poppins","Noto Sans JP",sans-serif}' +
    'html[lang="ja"] .chapter-title{font-family:"Hahmlet","Noto Serif JP",serif}' +
    'html[lang="ja"] p{line-break:strict}';
  document.head.appendChild(style);

  var fontsLoaded = false;
  function loadFonts() {
    if (fontsLoaded) return;
    fontsLoaded = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@400;500&display=swap';
    document.head.appendChild(l);
  }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-toggle';
  var brand = document.querySelector('header .brand');
  if (brand) brand.insertAdjacentElement('afterend', btn);

  function apply(lang) {
    items.forEach(function (it) {
      it.el.innerHTML = (lang === 'ja') ? it.ja : it.en;
    });
    document.documentElement.lang = lang;
    document.title = (lang === 'ja') ? (TITLES[origTitle] || origTitle) : origTitle;
    btn.textContent = (lang === 'ja') ? 'EN' : 'JP';
    btn.setAttribute('aria-label', (lang === 'ja') ? 'Switch to English' : '日本語に切り替える');
    if (lang === 'ja') loadFonts();
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var current = 'en';
  try {
    var saved = localStorage.getItem('lang');
    if (saved) {
      current = saved;
    } else if ((navigator.language || '').toLowerCase().indexOf('ja') === 0) {
      /* First visit, no saved choice: follow the device's language. */
      current = 'ja';
    }
  } catch (e) {}
  apply(current);

  btn.addEventListener('click', function () {
    current = (current === 'en') ? 'ja' : 'en';
    apply(current);
  });
})();
