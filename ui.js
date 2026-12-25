(function () {
  const $ = id => document.getElementById(id);
  const CLOUD = 'M7 18.5a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9.6a4.5 4.5 0 0 1 .5 8.9z';
  const CLOUD_UP = 'M7 15a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 6.1a4.5 4.5 0 0 1 .5 8.9z';
  const P = {
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    close:'<path d="M6 6l12 12M18 6 6 18"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    nav:'<path d="M12 3 4.5 20.5 12 16.5l7.5 4z"/>',
    phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    list:'<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8.5 9.5 1.5 1.5 3-3M8.5 15.5h7"/>',
    share:'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    install:'<path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 20h14"/>',
    sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    pin:'<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    target:'<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/>',
    check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    alert:'<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.3"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    // 날씨
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    partly:'<path d="M8 3.5V5M3.6 5.8l1 1M2.2 10.5h1.5M12.4 5.8l-1 1"/><path d="M5.4 10.2a3 3 0 0 1 5-2.2"/><path d="M9.5 19.5a3.6 3.6 0 0 1-.5-7.17 5 5 0 0 1 9.5-.93 3.9 3.9 0 0 1 .3 8.1z"/>',
    cloud:'<path d="' + CLOUD + '"/>',
    fog:'<path d="M7 13.5a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 4.6a4.5 4.5 0 0 1 2.9 7.4"/><path d="M4 16.5h16M6.5 20h11"/>',
    drizzle:'<path d="' + CLOUD_UP + '"/><path d="M9.5 18v2M14.5 18v2"/>',
    rain:'<path d="' + CLOUD_UP + '"/><path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3"/>',
    snow:'<path d="' + CLOUD_UP + '"/><path d="M8 18.5v.2M12 18.5v.2M16 18.5v.2M10 21v.2M14 21v.2"/>',
    thunder:'<path d="' + CLOUD_UP + '"/><path d="m12.8 16.5-2 2.5h3l-2 2.5"/>',
    drop:'<path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z"/>',
    thermo:'<path d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
    wind:'<path d="M3 9h10a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h7"/>',
    umbrella:'<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0M12 3.5v-1"/>',
    sunset:'<path d="M3.5 17h17M7 20.5h10M7.5 17a4.5 4.5 0 0 1 9 0M12 5v4M9.8 7 12 9.2 14.2 7M5 11.5l1.2 1.2M19 11.5l-1.2 1.2"/>',
    // 컨셉 · 종류 · 시설
    family:'<circle cx="8" cy="7" r="2.6"/><circle cx="16.5" cy="8.5" r="2"/><path d="M3.5 19.5c0-3.6 2-5.7 4.5-5.7s4.5 2.1 4.5 5.7M14.2 14c.7-.4 1.5-.6 2.3-.6 2.3 0 4 1.8 4 5.1"/>',
    star:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    coin:'<circle cx="12" cy="12" r="8.5"/><path d="m8.3 9 1.7 6 2-5.5 2 5.5 1.7-6M7.8 11.8h8.4"/>',
    mountain:'<path d="M2.5 19 9 7.5l4 6.5 2.5-3.5 6 8.5z"/><path d="m7.3 10.5 1.7 1.3 1.7-1.3"/>',
    moonstar:'<path d="M19 15A7.5 7.5 0 0 1 9 5a7.5 7.5 0 1 0 10 10z"/><path d="M17 3.5v3.5M15.2 5.2h3.6"/>',
    plug:'<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',
    leaf:'<path d="M5 19C5 10 10 5 19.5 4.5 19 14 14 19 5 19z"/><path d="M5 19 13 11"/>',
    wave:'<path d="M3 16.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0M3 10.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/>',
    moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    backpack:'<path d="M7 9a5 5 0 0 1 10 0v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M9.5 5V4a2.5 2.5 0 0 1 5 0v1M9.5 13h5v3h-5z"/>',
    flag:'<path d="M6 21V4M6 5h11l-2.5 3.5L17 12H6"/>',
    tent:'<path d="M12 4.5 3 20h18z"/><path d="M12 12.5 9.5 20M12 12.5l2.5 7.5M12 4.5V3"/>',
    tree:'<path d="M12 3 6.5 10.5h3L5 17h14l-4.5-6.5h3z"/><path d="M12 17v4"/>',
    cabin:'<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5h4v5"/>',
    grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    car:'<path d="M4.5 17v-4.5l1.9-4.6a2 2 0 0 1 1.9-1.2h7.4a2 2 0 0 1 1.9 1.2l1.9 4.6V17z"/><path d="M4.5 12.5h15M6.5 17v2M17.5 17v2M7.5 14.8h1M15.5 14.8h1"/>',
    walk:'<circle cx="13" cy="4.5" r="1.7"/><path d="m8.5 21 2.5-6.5-2-2.5 1.5-4.5 3 .5 2 3.5 3 1M13.5 14.5l2.5 2.5 1 4"/>',
    bolt:'<path d="M13 2.5 5.5 13.5H11l-1 8 7.5-11H12z"/>',
    shower:'<path d="M5 21V7a3.5 3.5 0 0 1 7 0"/><path d="M8.5 10h7a3.5 3.5 0 0 0-7 0z"/><path d="M10 13.5V15M12 14.5V16M14 13.5V15"/>',
    swing:'<path d="M4 20.5 8 4h8l4 16.5"/><path d="M10 4v9.5M14 4v9.5M9 13.5h6"/>',
    swim:'<circle cx="16.5" cy="7.5" r="1.8"/><path d="m5 13 5-4 3 3"/><path d="M3 17.5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/>',
    paw:'<circle cx="7" cy="10.5" r="1.5"/><circle cx="10.5" cy="6.5" r="1.5"/><circle cx="15" cy="7" r="1.5"/><circle cx="18" cy="11" r="1.5"/><path d="M8.5 17.3c0-2.4 1.9-4.3 4-4.3s4 1.9 4 4.1c0 1.6-1.4 2.3-2.6 1.8a3.6 3.6 0 0 0-2.8 0c-1.2.5-2.6-.1-2.6-1.6z"/>',
    cart:'<path d="M3 4.5h2.5l2 10h9.5l2-7H6.5"/><circle cx="9" cy="18.5" r="1.4"/><circle cx="16" cy="18.5" r="1.4"/>',
    flame:'<path d="M12 21a6 6 0 0 1-6-6c0-3 2-4.5 3-7 .5 1.5 1.5 2.3 2.5 2.5C11 8 12 5 14.5 3c0 3 3.5 5.5 3.5 10.5A6 6 0 0 1 12 21z"/>',
    noflame:'<path d="M12 21a6 6 0 0 1-6-6c0-3 2-4.5 3-7 .5 1.5 1.5 2.3 2.5 2.5C11 8 12 5 14.5 3c0 3 3.5 5.5 3.5 10.5A6 6 0 0 1 12 21z"/><path d="M4 4l16 16"/>'
  };
  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.info) + '</svg>'; }
  function icon(name, cls) { const s = document.createElement('span'); s.className = 'ic' + (cls ? ' ' + cls : ''); s.innerHTML = svg(name); return s; }
  document.querySelectorAll('[data-ic]').forEach(e => { if (e.classList.contains('ic')) e.innerHTML = svg(e.dataset.ic); else e.appendChild(icon(e.dataset.ic)); });
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function it(ic, text, tag, cls) { const e = el(tag || 'span', cls); e.appendChild(icon(ic)); e.appendChild(el('span', '', text)); return e; }
  function load(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

  const STAYS = [
    { id:'day',  label:'당일',      desc:'가는 날을 누르세요' },
    { id:'trip', label:'1박',       desc:'가는 날을 누르면 다음 날까지예요' },
    { id:'late', label:'저녁 출발', desc:'5시쯤 출발하는 1박이에요. 가는 날을 누르세요' }
  ];
  const TIMESET = [[60, '1시간'], [120, '2시간'], [180, '3시간'], [0, '전체']];
  const KINDS = [
    { id:'tent',   icon:'tent',  label:'캠핑' },
    { id:'picnic', icon:'car',   label:'차크닉·노지', short:'차크닉' },
    { id:'forest', icon:'tree',  label:'휴양림' },
    { id:'glamp',  icon:'cabin', label:'글램핑' },
    { id:'all',    icon:'grid',  label:'전체' }
  ];
  const KIND_LABEL = { picnic:['car', '차크닉'], wild:['tent', '노지 캠핑'], forest:['tree', '자연휴양림'], knps:['mountain', '국립공원'], auto:['tent', '캠핑장'], camp:['tent', '캠핑장'], private:['tent', '캠핑장'], glamp:['cabin', '글램핑·카라반'] };
  const CITIES = DRIVE_CITY;
  const TOPO = '<svg viewBox="0 0 300 300" aria-hidden="true"><path d="M150 138c14-6 30 2 32 16s-10 26-26 26-28-10-26-24 8-14 20-18z"/><path d="M146 112c26-12 58 2 62 30s-18 54-50 54-56-22-52-50 18-24 40-34z"/><path d="M140 86c40-18 88 4 94 48s-28 82-76 82-84-34-78-76 26-38 60-54z"/><path d="M134 60c54-24 118 6 126 66s-38 110-102 110S46 190 54 134s34-52 80-74z"/><path d="M128 34c68-30 148 8 158 84s-48 138-128 138S18 198 28 128 70 62 128 34z"/><path d="M122 8c82-36 178 10 190 102S254 276 158 276-10 206 2 122 52 42 122 8z"/></svg>';

  const state = { open: null, forecasts: null, points: [], all: SITES.slice(), dates: [], selected: [], mode: 'trip', preset: null, maxMin: 0, concept: 'family',
    needElec: false, needCar: false, kind: 'tent', tent: null, ranked: [], shown: 10, tab: 'reco', fav: [], check: {}, mine: [], q: '', wxTime: null, stale: false, canInstall: false };
  // 지금 고를 수 있는 취향만: 단풍은 가을(9~11월)에만, 차크닉에선 가성비·편의를 숨겨요
  function visibleConcepts() {
    const m = parseInt(todayStr().slice(5, 7), 10), fall = m >= 9 && m <= 11, picnic = state.kind === 'picnic';
    return CONCEPTS.filter(c => !(c.id === 'autumn' && !fall) && !(picnic && (c.id === 'value' || c.id === 'comfort')));
  }
  const effConcept = () => visibleConcepts().some(c => c.id === state.concept) ? state.concept : 'family';
  const conceptObj = () => CONCEPTS.find(c => c.id === effConcept()) || CONCEPTS[0];
  function setOpen(k) { state.open = state.open === k ? null : k; renderOpen(); }
  function renderOpen() {
    document.querySelectorAll('[data-pick]').forEach(e => { e.hidden = e.dataset.pick !== state.open; });
    document.querySelectorAll('.sumb').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.open === state.open)));
  }
  document.querySelectorAll('.sumb').forEach(b => b.addEventListener('click', () => setOpen(b.dataset.open)));
  document.querySelectorAll('[data-done]').forEach(b => b.addEventListener('click', () => { state.open = null; renderOpen(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  const todayStr = () => state.dates[0] || new Date().toISOString().slice(0, 10);
  const opts = extra => Object.assign({ maxKm: state.maxMin ? 9999 : 250, maxMin: state.maxMin, concept: effConcept(), kindFilter: state.kind, mode: state.mode, needElec: state.kind !== 'picnic' && state.needElec, needCar: state.kind !== 'picnic' && state.needCar, tent: state.kind === 'picnic' ? null : state.tent }, extra || {});
  const persist = () => { save('camp5.days', state.selected); save('camp5.mode', state.mode); save('camp5.preset', state.preset); };
  const isFav = id => state.fav.includes(id);

  // ── 탭 ──
  function setTab(t) {
    state.tab = t;
    document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
    document.querySelectorAll('main > .pane').forEach(p => p.classList.toggle('on', p.id === 'pane-' + t));
    if (t === 'fav') renderFav(); if (t === 'check') renderCheck(); if (t === 'more') renderMore();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

  // ── 출발지 · 날씨 받은 시각 ──
  function agoText(t) { const m = Math.round((Date.now() - t) / 60000); return m < 2 ? '방금 받은 날씨' : m < 60 ? m + '분 전 날씨' : Math.round(m / 60) + '시간 전 날씨'; }
  function renderHome() {
    $('fromName').textContent = HOME.name;
    $('distLab').textContent = HOME.name + '에서 차로';
    $('wxAgo').textContent = state.wxTime ? ' · ' + agoText(state.wxTime) : '';
    const sel = $('homeSel');
    if (!sel.options.length) CITIES.forEach(c => { const o = el('option', '', c[0]); o.value = c[0]; sel.appendChild(o); });
    let mine = sel.querySelector('option[value="내 위치"]');
    if (HOME.name === '내 위치' && !mine) { mine = el('option', '', '내 위치'); mine.value = '내 위치'; sel.insertBefore(mine, sel.firstChild); }
    sel.value = HOME.name;
  }
  function setHome(name, lat, lon) {
    HOME.name = name; HOME.lat = lat; HOME.lon = lon; save('camp5.home', { name, lat, lon });
    state.shown = 10; renderHome(); render(); if ($('q').value) doSearch();
  }
  $('homeSel').addEventListener('change', e => { const c = CITIES.find(x => x[0] === e.target.value); if (c) setHome(c[0], c[1], c[2]); });
  $('gpsBtn').addEventListener('click', () => {
    const b = $('gpsBtn'), lab = b.lastChild; if (!navigator.geolocation) { lab.textContent = '위치를 쓸 수 없어요'; return; }
    lab.textContent = '찾는 중';
    navigator.geolocation.getCurrentPosition(
      p => { lab.textContent = '내 위치'; setHome('내 위치', Math.round(p.coords.latitude * 1000) / 1000, Math.round(p.coords.longitude * 1000) / 1000); },
      () => { lab.textContent = '위치 허용이 필요해요'; setTimeout(() => { lab.textContent = '내 위치'; }, 3000); },
      { timeout: 10000, maximumAge: 600000 });
  });
  $('fromBtn').addEventListener('click', () => { state.open = 'cond'; renderOpen(); });

  // ── 선택 칩 ──
  function applySelection(dates, mode, preset) { state.selected = dates; state.mode = mode; state.preset = preset || null; persist(); render(); }
  function applyDefaultDay() { // 처음엔 다가오는 일요일 당일
    const d = state.dates.find(x => dowOf(x) === 0) || state.dates[0]; applySelection([d], 'day', null);
  }
  function setStay(m) {
    const d0 = state.selected.find(x => state.dates.includes(x)), ds = d0 ? datesFrom(d0, m, state.dates) : null;
    if (ds) applySelection(ds, m, null); else { state.mode = m; state.preset = null; persist(); render(); }
  }
  // 달력: 일~토 한 줄씩. 날씨는 출발지 근처 예보예요
  function renderCalendar() {
    const seg = $('staySeg'); seg.textContent = '';
    STAYS.forEach(t => { const b = el('button', '', t.label); b.type = 'button'; b.setAttribute('aria-pressed', String(state.mode === t.id)); b.addEventListener('click', () => setStay(t.id)); seg.appendChild(b); });
    $('stayDesc').textContent = (STAYS.find(t => t.id === state.mode) || STAYS[0]).desc;
    const cal = $('cal'); cal.textContent = '';
    DOW.forEach((w, i) => cal.appendChild(el('span', 'dw' + (i === 0 ? ' red' : ''), w)));
    if (!state.dates.length) return;
    let near = null, nd = 1e9; state.points.forEach((p, i) => { const k = haversineKm(HOME.lat, HOME.lon, p.lat, p.lon); if (k < nd && state.forecasts[i] && state.forecasts[i].daily) { nd = k; near = state.forecasts[i].daily; } });
    for (let i = 0; i < dowOf(state.dates[0]); i++) cal.appendChild(el('span', ''));
    const sel = state.selected;
    state.dates.forEach((d, i) => {
      const ds = datesFrom(d, state.mode, state.dates), k = sel.indexOf(d), p = d.split('-').map(Number);
      const k2 = near ? near.time.indexOf(d) : -1, w = k2 >= 0 ? weatherInfo(near.weather_code[k2]) : null;
      const b = el('button', 'cd' + (isRedDay(d) ? ' red' : '') + (k >= 0 && sel.length > 1 ? (k === 0 ? ' s0' : k === sel.length - 1 ? ' s1' : ' sm') : '')); b.type = 'button';
      b.setAttribute('aria-pressed', String(k >= 0)); b.setAttribute('aria-label', dayLabel(d) + (w ? ' ' + w[1] : '')); b.disabled = !ds;
      b.appendChild(el('b', '', p[2] === 1 ? p[1] + '/1' : String(p[2])));
      if (w) b.appendChild(icon(w[0], ['rain', 'drizzle', 'thunder', 'snow'].includes(w[0]) ? 'wet' : ''));
      b.appendChild(el('small', '', i === 0 ? '오늘' : ''));
      b.addEventListener('click', () => { state.open = null; state.shown = 10; applySelection(ds, state.mode, null); });
      cal.appendChild(b);
    });
    const m0 = Number(state.dates[0].slice(5, 7)), m1 = Number(state.dates[state.dates.length - 1].slice(5, 7)); $('calMonth').textContent = m0 === m1 ? m0 + '월' : m0 + '월 ~ ' + m1 + '월';
    const h = nextHoliday(todayStr()), hb = $('holiBtn'); hb.hidden = !h;
    if (h) {
      hb.textContent = ''; hb.appendChild(el('b', '', h.label)); hb.appendChild(el('span', '', rangeLabel(h.dates) + (h.dates.every(d => state.dates.includes(d)) ? '' : ' · 날씨는 아직')));
      hb.setAttribute('aria-pressed', String(state.preset === 'holiday')); hb.onclick = () => { state.open = null; state.shown = 10; applySelection(h.dates, 'trip', 'holiday'); };
    }
  }
  function chip(text, pressed, onClick, cls, ic) {
    const b = el('button', 'chip' + (cls ? ' ' + cls : '')); b.type = 'button'; if (ic) b.appendChild(icon(ic)); b.appendChild(el('span', '', text));
    b.setAttribute('aria-pressed', String(pressed)); b.addEventListener('click', onClick); return b;
  }
  function tile(ic, label, pressed, pick) {
    const t = el('button', 'tile'); t.type = 'button'; t.setAttribute('aria-pressed', String(pressed)); t.appendChild(icon(ic)); t.appendChild(el('span', '', label));
    t.addEventListener('click', () => { pick(); state.shown = 10; state.open = null; render(); }); return t;
  }
  function renderControls() {
    renderCalendar();
    const cb = $('conceptChips'); cb.textContent = '';
    visibleConcepts().forEach(c => {
      cb.appendChild(tile(c.icon, c.label, effConcept() === c.id, () => { state.concept = c.id; save('camp5.concept', c.id); }));
    });
    $('conceptDesc').textContent = conceptObj().desc;
    const kb = $('kindChips'); kb.textContent = '';
    KINDS.forEach(k => kb.appendChild(tile(k.icon, k.label, state.kind === k.id, () => { state.kind = k.id; save('camp5.kind', k.id); })));
    const tb = $('timeSeg'); tb.textContent = '';
    TIMESET.forEach(([m, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', String(state.maxMin === m)); b.addEventListener('click', () => { state.maxMin = m; save('camp5.min', m); state.shown = 10; render(); }); tb.appendChild(b); });
    const picnic = state.kind === 'picnic';
    document.querySelectorAll('.camponly').forEach(e => { e.hidden = picnic; });
    const n = picnic ? 0 : (state.needElec ? 1 : 0) + (state.needCar ? 1 : 0) + (state.tent ? 1 : 0), far = TIMESET.find(x => x[0] === state.maxMin) || TIMESET[3];
    const kd = KINDS.find(k => k.id === state.kind) || KINDS[0]; $('sumKind').textContent = kd.short || kd.label;
    $('sumWhen').textContent = state.selected.length ? dayLabel(state.selected[0]) : '고르기';
    $('sumStay').textContent = state.selected.length > 2 ? (state.selected.length - 1) + '박' : state.selected.length === 2 ? '1박' : state.selected.length ? '당일' : '언제';
    $('sumTaste').textContent = conceptObj().label;
    $('sumCond').textContent = (state.maxMin ? far[1] : n ? '조건' : '전체') + (n ? ' +' + n : '');
    renderOpen();
  }

  // ── 하트(찜) · 공유 ──
  function heartBtn(site) {
    const b = el('button', 'heart'); b.type = 'button'; b.dataset.id = site.id; b.setAttribute('aria-label', site.n + ' 찜'); b.setAttribute('aria-pressed', String(isFav(site.id)));
    b.appendChild(icon('heart'));
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); toggleFav(site.id); });
    return b;
  }
  function toggleFav(id) {
    state.fav = isFav(id) ? state.fav.filter(x => x !== id) : state.fav.concat(id); save('camp5.fav', state.fav);
    document.querySelectorAll('.heart').forEach(h => { if (h.dataset.id === id) h.setAttribute('aria-pressed', String(isFav(id))); });
    updateFavNum(); if (state.tab === 'fav') renderFav();
  }
  function updateFavNum() { const n = $('favNum'); n.hidden = state.fav.length === 0; n.textContent = String(state.fav.length); }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} document.body.removeChild(t); return ok;
  }
  async function shareSite(r, btn) {
    const text = siteShareText(r, state.selected, actionsFor(r.site).book);
    if (navigator.share) { try { await navigator.share({ title: r.site.n, text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const ok = await copyText(text), lab = btn.querySelector('span:last-child'), old = lab.textContent;
    lab.textContent = ok ? '복사됨' : '복사 막힘'; setTimeout(() => { lab.textContent = old; }, 1800);
  }

  // ── 카드 ──
  function featureChips(s) {
    const out = [], am = s.am || '';
    if (s.car === 'y') out.push(['car', '차 옆', 'ok']); else if (s.car === 'p') out.push(['walk', '주차 후 조금 걸어요']); else if (s.car === 'n') out.push(['walk', '차 못 들어감', 'warn']);
    if (s.elec === 'y') out.push(['bolt', '전기', 'ok']);
    if (am.includes('h')) out.push(['shower', '온수']);
    if (s.est ? am.includes('p') : s.k >= 4) out.push(['swing', s.est ? '놀이터' : '아이 좋음']);
    if (am.includes('w')) out.push(['swim', '물놀이']);
    if (s.pets === 1 || s.pets === 2) out.push(['paw', s.pets === 2 ? '소형견' : '반려동물']);
    if (am.includes('m')) out.push(['cart', '마트']);
    if (am.includes('k')) out.push(['flame', '장작']);
    if (s.fire === 0) out.push(['noflame', '화로 불가', 'warn']);
    return out.slice(0, 7);
  }
  function actionsRow(r) {
    const s = r.site, a = actionsFor(s); const items = s.spot ? [['nav', '길찾기', a.nav, true], ['search', '검색', a.search]] : [['calendar', '예약', a.book, true], ['search', '검색', a.search], ['nav', '길찾기', a.nav]];
    if (a.tel) items.push(['phone', '전화', a.tel]);
    const row = el('div', 'acts'); row.style.setProperty('--n', String(items.length + 1));
    items.forEach(([ic, label, href, main]) => {
      const x = el('a', 'act' + (main ? ' main' : '')); x.href = href; if (href.indexOf('http') === 0) { x.target = '_blank'; x.rel = 'noopener'; }
      x.appendChild(icon(ic)); x.appendChild(el('span', '', label)); row.appendChild(x);
    });
    const sh = el('button', 'act'); sh.type = 'button'; sh.appendChild(icon('share')); sh.appendChild(el('span', '', '공유')); sh.addEventListener('click', () => shareSite(r, sh)); row.appendChild(sh);
    return row;
  }
  function daysStrip(r) {
    const days = el('div', 'days' + (r.days.length === 1 ? ' one' : ''));
    r.days.forEach(d => {
      const w = weatherInfo(d.code); const cell = el('div', 'day'); cell.title = w[1];
      cell.appendChild(el('div', 'd', dayLabel(d.date)));
      cell.appendChild(icon(w[0], w[0] === 'sun' || w[0] === 'partly' ? 'sun' : ''));
      cell.appendChild(el('div', 't', Math.round(d.tmin) + '° / ' + Math.round(d.tmax) + '°'));
      const rr = el('div', 'r'); rr.appendChild(icon('drop')); rr.appendChild(document.createTextNode(Math.round(d.pop ?? 0) + '%')); cell.appendChild(rr);
      days.appendChild(cell);
    });
    return days;
  }
  function makeBody(r, hero) {
    const s = r.site, body = el('div', 'cbody');
    if (!hero) {
      const wp = weatherPhrase(r), rs = el('p', 'reason'); rs.appendChild(it(wp.ic, wp.t)); body.appendChild(rs);
      if (r.days.length) body.appendChild(daysStrip(r));
    }
    const feats = el('div', 'feats'), kl = KIND_LABEL[s.kind] || KIND_LABEL.camp;
    feats.appendChild(it(kl[0], kl[1], 'span', 'ft'));
    if (s.unsure) feats.appendChild(it('alert', '운영 재개 확인', 'span', 'ft warn'));
    else if (s.spot) {
      if (s.ban) feats.appendChild(it('alert', '야영·취사 금지', 'span', 'ft warn'));
      else if (s.allowed) feats.appendChild(it('check', '야영 가능', 'span', 'ft ok'));
      else if (s.gray) feats.appendChild(it('alert', '야영 허용 확인 필요', 'span', 'ft warn'));
      if (s.wc) feats.appendChild(it('check', '화장실', 'span', 'ft'));
      if (s.tentOk === 'no') feats.appendChild(it('alert', '텐트 금지', 'span', 'ft warn')); else if (s.tentOk === 'ok') feats.appendChild(it('check', '그늘막 가능', 'span', 'ft ok')); else if (s.tentOk === 'cond') feats.appendChild(it('alert', '그늘막 조건 있음', 'span', 'ft warn'));
      const ask = s.kind === 'picnic' ? [s.tentOk ? '' : '그늘막', s.cookOk ? '' : '취사'].filter(Boolean).join('·') : '';
      if (ask) feats.appendChild(it('info', ask + ' 확인 필요', 'span', 'ft')); // 모르는 건 모른다고 알려줘요
      if (s.cookOk === 'no') feats.appendChild(it('noflame', '취사 금지', 'span', 'ft warn'));
      if (s.kidsNote) feats.appendChild(it('swing', s.kidsNote, 'span', 'ft'));
    }
    else feats.appendChild(it(s.est ? 'info' : 'check', s.est ? '공공자료' : '직접 확인', 'span', 'ft' + (s.est ? '' : ' ok')));
    if (s.ct) feats.appendChild(el('span', 'ft', s.ct + '자리'));
    if (!s.spot) featureChips(s).forEach(([ic, t, cls]) => feats.appendChild(it(ic, t, 'span', 'ft' + (cls ? ' ' + cls : ''))));
    body.appendChild(feats);
    if (s.blurb) body.appendChild(el('p', 'blurb', s.blurb));
    if (s.price) body.appendChild(it('coin', s.price, 'p', 'price'));
    else if (!s.spot) body.appendChild(it('coin', '요금을 아직 못 찾았어요. 검색이나 전화로 확인하세요', 'p', 'price none'));
    if (s.spot && s.season) body.appendChild(it('calendar', s.season, 'p', 'price none'));
    if (s.spot) body.appendChild(el('p', 'hint', (s.approx ? '위치는 대략이라 길찾기는 이름으로 검색해요. ' : '') + (s.psrc === 'official' ? '' : '정보는 후기·기사 기준이에요')));
    if (s.pd && r.mode !== 'day') body.appendChild(it('sun', '당일 이용 ' + wonText(s.pd), 'p', 'price'));
    if (s.psrc === 'blog' && !s.spot) body.appendChild(el('p', 'hint', '요금은 후기 글 기준이라 다를 수 있어요. 예약 전에 확인하세요'));
    if (r.hasWeekday && s.wk) body.appendChild(it('check', '평일 요금이 더 싸요', 'p', 'price good'));
    if (r.tentWarn) body.appendChild(el('div', 'warnline', '내 텐트(' + state.tent + 'm)가 데크(' + s.deck + 'm)보다 커요'));
    if (s.pros || s.cons) {
      const ul = el('ul', 'pc');
      (s.pros || []).forEach(t => ul.appendChild(it('check', t, 'li', 'p')));
      (s.cons || []).forEach(t => ul.appendChild(it('alert', t, 'li', 'c')));
      if (hero) body.appendChild(ul);
      else { const f = el('details', 'fold'); f.appendChild(el('summary', 'chev', '좋은 점과 주의할 점')); f.appendChild(ul); body.appendChild(f); }
    }
    if (hero) {
      const tips = prepTips(r, state.selected);
      if (tips.length) { const ul = el('ul', 'tips'); tips.forEach(x => ul.appendChild(it(x.ic, x.t, 'li'))); body.appendChild(ul); }
    }
    body.appendChild(actionsRow(r));
    return body;
  }
  function tagInfo(r) { if (r.site.ban) return { cls: 'bad', text: '금지' }; const b = band(r.score); return { cls: r.rainy ? 'bad' : b[1], text: r.rainy ? wetWord(r) + ' 예보' : r.noWx ? '예보 전' : b[0] }; }
  function makeCard(r, i, hero) {
    const s = r.site, c = conceptObj(), t = tagInfo(r);
    const li = el('li');
    if (hero) {
      const card = el('article', 'hero'), head = el('div', 'head');
      const topo = el('div', 'topo'); topo.innerHTML = TOPO; head.appendChild(topo);
      const lab = el('div', 'lab'); lab.appendChild(el('span', '', c.label + ' 추천 1위'));
      const hb = el('div', 'hbtns'); hb.appendChild(heartBtn(s)); lab.appendChild(hb); head.appendChild(lab);
      head.appendChild(el('h2', 'name', s.n));
      const meta = el('div', 'meta'); meta.appendChild(it('pin', s.area)); meta.appendChild(it('car', driveText(r.min))); const hp = priceLine(s, r.mode); meta.appendChild(it('coin', hp.text, 'span', hp.known ? 'pk' : '')); head.appendChild(meta);
      const sb = el('div', 'scorebox'), ring = el('div', 'ring' + (t.cls === 'bad' ? ' bad' : '')), C = 2 * Math.PI * 29;
      ring.innerHTML = '<svg viewBox="0 0 68 68" aria-hidden="true"><circle class="bg" cx="34" cy="34" r="29"/><circle class="fg" cx="34" cy="34" r="29" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - r.score / 100)).toFixed(1) + '"/></svg>';
      ring.appendChild(el('b', '', String(r.score))); ring.setAttribute('aria-label', r.score + '점'); sb.appendChild(ring);
      const tx = el('div'), v = el('div', 'v'); v.textContent = t.text; tx.appendChild(v);
      const wp = weatherPhrase(r); if (r.rainy) wp.t = '확률 ' + Math.round(Math.max(...r.days.map(d => d.pop ?? 0))) + '%'; tx.appendChild(it(wp.ic, wp.t, 'div', 'w')); sb.appendChild(tx); head.appendChild(sb);
      if (r.days.length) head.appendChild(daysStrip(r));
      card.appendChild(head);
      const below = el('div', 'below'); below.appendChild(makeBody(r, true)); card.appendChild(below);
      li.appendChild(card); return li;
    }
    const d = el('details', 'item'); const sum = el('summary', 'irow');
    sum.appendChild(el('span', 'rank', String(i + 1)));
    const mid = el('div'); mid.appendChild(el('div', 'nm', s.n)); mid.appendChild(el('div', 'mt', s.area + ' · ' + driveText(r.min))); const pl = priceLine(s, r.mode); mid.appendChild(el('div', 'pr' + (pl.known ? ' pk' : ''), pl.text)); sum.appendChild(mid);
    const sc = el('div', 'sc'); sc.appendChild(el('b', t.cls, String(r.score))); sc.appendChild(el('span', t.cls, t.text)); sum.appendChild(sc);
    sum.appendChild(heartBtn(s));
    d.appendChild(sum);
    let filled = false; d.addEventListener('toggle', () => { if (d.open && !filled) { filled = true; d.appendChild(makeBody(r, false)); } });
    li.appendChild(d); return li;
  }
  function rankGroup(rows, startIdx) { const ol = el('ol', 'rank-list'); rows.forEach((r, i) => ol.appendChild(makeCard(r, startIdx + i, false))); return ol; }

  // ── 추천 화면 ──
  function makeSuggest() {
    const sug = suggestDates(state.forecasts, state.all, state.dates, opts()).filter(x => !x.rainy);
    if (!sug.length) return null;
    const box = el('li', 'sug');
    box.appendChild(el('h3', 'q', '가기 좋은 날'));
    const row = el('div', 'hs');
    sug.forEach(sg => {
      const b = el('button', 'sg'); b.type = 'button';
      b.appendChild(el('span', 't', sg.label));
      const s2 = el('span', 's'); s2.appendChild(el('i', '', sg.top)); s2.appendChild(el('b', '', sg.score + '점')); b.appendChild(s2);
      b.addEventListener('click', () => { applySelection(sg.dates, sg.mode, null); window.scrollTo({ top: 0, behavior: 'smooth' }); }); row.appendChild(b);
    });
    box.appendChild(row); return box;
  }
  function showStatus(text, cls, retry) {
    const s = $('status'); s.hidden = false; s.className = 'status' + (cls ? ' ' + cls : ''); s.textContent = text;
    if (retry) { const b = el('button', 'btn fill', '다시 불러오기'); b.type = 'button'; b.style.flex = 'none'; b.addEventListener('click', () => start(true)); s.appendChild(b); }
  }
  function render() {
    renderControls(); renderHome(); updateFavNum();
    const list = $('list'); list.textContent = '';
    $('moreBtn').hidden = true;
    if (!state.forecasts) return;
    if (!state.selected.length) { showStatus('위에서 가는 날을 골라주세요'); return; }
    state.ranked = rankSites(state.forecasts, state.all, state.selected, opts());
    if (!state.ranked.length) { showStatus('조건에 맞는 곳이 없어요. 거리를 늘리거나 조건을 풀어보세요'); return; }
    $('status').hidden = true;
    const top = state.ranked[0], poor = top.rainy || (!top.noWx && top.score < 50);
    const sugLi = makeSuggest();
    list.appendChild(makeCard(top, 0, true));
    if (sugLi) list.appendChild(sugLi);
    if (sugLi && poor) { // 날씨가 나쁜 날엔 1위 카드 안의 작은 버튼으로 '가기 좋은 날'까지 바로 내려가요
      const b = el('button', 'other', '다른 날 보기'); b.type = 'button';
      b.addEventListener('click', () => { const y = sugLi.getBoundingClientRect().top + window.scrollY - 16; window.scrollTo({ top: y, behavior: 'smooth' }); });
      list.querySelector('.hero .scorebox').appendChild(b);
    }
    const rest = state.ranked.slice(1, state.shown);
    if (rest.length) {
      const li = el('li'); const h = el('h3', 'q'); h.appendChild(document.createTextNode('다음 추천 ')); h.appendChild(el('span', 'count', '조건에 맞는 곳 ' + state.ranked.length + '곳')); li.appendChild(h);
      li.appendChild(rankGroup(rest, 1)); list.appendChild(li);
    }
    $('moreBtn').hidden = state.ranked.length <= state.shown;
  }

  // ── 이름·지역 검색 ──
  function emptyBox(ic, text) { const e = el('div', 'empty'); if (ic) e.appendChild(icon(ic)); e.appendChild(el('span', '', text)); return e; }
  function doSearch() {
    const qv = $('q').value.trim(), res = $('searchRes'); res.textContent = '';
    $('recoWrap').hidden = !!qv; res.hidden = !qv;
    if (!qv || !state.forecasts) return;
    const norm = s => s.replace(/\s+/g, '').toLowerCase(), nq = norm(qv);
    const ids = new Set(state.all.filter(s => norm(s.n).includes(nq) || norm(s.area).includes(nq)).map(s => s.id));
    if (!state.selected.length) { res.appendChild(emptyBox('calendar', '먼저 가는 날을 골라주세요')); return; }
    const ranked = rankSites(state.forecasts, state.all, state.selected, opts({ maxKm: 9999, maxMin: 0, kindFilter: 'all', needElec: false, needCar: false, tent: null, filter: s => ids.has(s.id) }));
    if (!ranked.length) { res.appendChild(emptyBox('search', '찾는 곳이 없어요')); return; }
    res.appendChild(el('div', 'count', ranked.length + '곳 찾았어요'));
    res.appendChild(rankGroup(ranked.slice(0, 30), 0));
  }
  $('searchBtn').addEventListener('click', () => { const b = $('searchBox'); b.hidden = !b.hidden; if (!b.hidden) $('q').focus(); else { $('q').value = ''; doSearch(); } });
  $('qClear').addEventListener('click', () => { $('q').value = ''; $('searchBox').hidden = true; doSearch(); });
  $('q').addEventListener('input', doSearch);

  // ── 찜 ──
  function renderFav() {
    const box = $('favList'); box.textContent = '';
    if (!state.fav.length) { box.appendChild(emptyBox('heart', '마음에 드는 곳에 하트를 눌러보세요')); return; }
    if (!state.forecasts || !state.selected.length) { box.appendChild(emptyBox('', '날씨를 불러오는 중이에요')); return; }
    const ids = new Set(state.fav);
    const ranked = rankSites(state.forecasts, state.all, state.selected, opts({ maxKm: 9999, maxMin: 0, kindFilter: 'all', needElec: false, needCar: false, tent: null, filter: s => ids.has(s.id) }));
    box.appendChild(el('p', 'count', rangeLabel(state.selected) + ' 날씨로 본 순서예요'));
    box.appendChild(rankGroup(ranked, 0));
    if (ranked.length < state.fav.length) box.appendChild(el('p', 'hint', '이 날짜에 쉬는 곳은 빠졌어요'));
  }

  // ── 준비물 ──
  const CHECK = [
    ['잠자리', ['텐트 · 팩 · 망치', '타프', '침낭', '매트 · 이불', '의자 · 테이블', '랜턴']],
    ['먹거리', ['버너 · 가스', '코펠 · 식기', '아이스박스', '식수 · 물통', '쓰레기봉투 · 집게', '수세미 · 행주']],
    ['전기', ['릴선(연장선)', '멀티탭', 'V2L 케이블', '보조배터리']],
    ['아이', ['간식', '놀거리(공 · 카드)', '여벌 옷', '상비약 · 밴드']]
  ];
  const CHECK_PICNIC = [
    ['자리', ['의자 · 테이블', '돗자리 · 담요', '그늘막 (되는 곳만)', '쓰레기봉투 · 물티슈']],
    ['먹거리', ['도시락 · 간식', '보온병 · 물', '아이스박스', '컵 · 수저']],
    ['전기', ['V2L 케이블', '멀티탭', '보조배터리']],
    ['아이', ['놀거리(공 · 카드)', '여벌 옷', '상비약 · 밴드']]
  ];
  function weatherExtras() {
    const r = state.ranked[0]; const out = [];
    if (r && !r.noWx) {
      const tmin = Math.min(...r.days.map(d => d.tmin)), tmax = Math.max(...r.days.map(d => d.tmax));
      const wind = Math.max(...r.days.map(d => d.wind ?? 0)), pop = Math.max(...r.days.map(d => d.pop ?? 0));
      if (tmin < 3) out.push('겨울 침낭 · 장갑');
      if (tmin < 10) out.push('핫팩', '전기요', '내복');
      if (pop >= 40) out.push('방수 타프', '여분 신발 · 우비');
      if (wind >= 30) out.push('긴 팩 · 로프');
      if (tmax >= 27) out.push('선크림 · 모자', '모기약');
    }
    if (state.selected.some(inFireSeason)) out.push('가스 · 전기 조리 (숯불 막힘)');
    return out;
  }
  function checkRow(t, onDel) {
    const lab = el('label', 'ci'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!state.check[t];
    cb.addEventListener('change', () => { state.check[t] = cb.checked; save('camp5.check', state.check); updateProg(); });
    lab.appendChild(cb); lab.appendChild(el('span', '', t));
    if (onDel) { const x = el('button', 'del'); x.type = 'button'; x.setAttribute('aria-label', t + ' 지우기'); x.appendChild(icon('close')); x.addEventListener('click', e => { e.preventDefault(); onDel(); }); lab.appendChild(x); }
    return lab;
  }
  function renderCheck() {
    const wrap = $('checkWrap'); wrap.textContent = '';
    const picnic = state.kind === 'picnic', base = picnic ? CHECK_PICNIC : CHECK;
    const groups = base.slice(); const ex = picnic ? weatherExtras().filter(t => !/침낭|전기요|긴 팩|숯불/.test(t)) : weatherExtras();
    if (ex.length) groups.unshift(['날씨 맞춤', ex, state.ranked[0] ? state.ranked[0].site.n : '']);
    groups.forEach(([title, items, sub]) => {
      const card = el('section', 'cg'); const h = el('h3', '', title); if (sub) h.appendChild(el('small', '', sub)); card.appendChild(h);
      items.forEach(t => card.appendChild(checkRow(t)));
      wrap.appendChild(card);
    });
    const mine = el('section', 'cg'); mine.appendChild(el('h3', '', '내 준비물'));
    state.mine.forEach(t => mine.appendChild(checkRow(t, () => { state.mine = state.mine.filter(x => x !== t); delete state.check[t]; save('camp5.mine', state.mine); save('camp5.check', state.check); renderCheck(); })));
    const row = el('form', 'addrow'), inp = el('input'), add = el('button', 'minibtn');
    inp.type = 'text'; inp.placeholder = '예: 물티슈, 보드게임'; inp.maxLength = 30; inp.setAttribute('aria-label', '내 준비물 추가'); inp.enterKeyHint = 'done';
    add.type = 'submit'; add.appendChild(icon('plus')); add.appendChild(el('span', '', '추가'));
    row.addEventListener('submit', e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; if (!state.mine.includes(v) && !CHECK.concat(CHECK_PICNIC).some(g => g[1].includes(v))) { state.mine.push(v); save('camp5.mine', state.mine); } renderCheck(); });
    row.appendChild(inp); row.appendChild(add); mine.appendChild(row); wrap.appendChild(mine);
    updateProg();
  }
  function updateProg() {
    const boxes = document.querySelectorAll('#checkWrap input[type=checkbox]'); const n = boxes.length; const d = [...boxes].filter(b => b.checked).length;
    $('progTxt').textContent = d + '/' + n; $('progBar').style.width = (n ? d / n * 100 : 0) + '%';
  }
  $('checkReset').addEventListener('click', () => { state.check = {}; save('camp5.check', state.check); renderCheck(); });

  // ── 더보기(공유·설치) ──
  const SHARE_URL = location.protocol.indexOf('http') === 0 ? location.origin + '/' : 'https://idyllic-platypus-d8035f.netlify.app/';
  const isStandalone = () => { try { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
  function fillBtn(id, ic, text) { const b = $(id); b.textContent = ''; b.appendChild(icon(ic)); b.appendChild(document.createTextNode(text)); }
  function renderMore() {
    fillBtn('shareBtn', 'share', '링크 보내기'); fillBtn('linkBtn', 'link', '링크 복사');
    const standalone = isStandalone();
    $('installCard').hidden = standalone;
    $('installBtn').hidden = !state.canInstall; if (state.canInstall) fillBtn('installBtn', 'install', '이 폰에 설치');
    $('installSteps').hidden = state.canInstall;
    $('installDot').hidden = !(state.canInstall && !standalone);
  }
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; state.canInstall = true; renderMore(); });
  window.addEventListener('appinstalled', () => { installEvt = null; state.canInstall = false; renderMore(); $('shareMsg').textContent = '설치됐어요. 홈 화면을 확인하세요'; });
  $('installBtn').addEventListener('click', async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; state.canInstall = false; renderMore(); });
  $('linkBtn').addEventListener('click', async () => { $('shareMsg').textContent = (await copyText(SHARE_URL)) ? '복사했어요. 카톡에 붙여넣으세요' : '복사가 막혔어요: ' + SHARE_URL; });
  $('shareBtn').addEventListener('click', async () => {
    const data = { title: '주말 캠핑 어디로', text: '날씨 보고 캠핑장을 골라주는 앱이에요', url: SHARE_URL };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    $('shareMsg').textContent = (await copyText(SHARE_URL)) ? '링크를 복사했어요. 카톡에 붙여넣으세요' : '복사가 막혔어요: ' + SHARE_URL;
  });
  $('moreBtn').addEventListener('click', () => { state.shown += 10; render(); });

  // ── 조건 입력 ──
  $('needElec').addEventListener('change', e => { state.needElec = e.target.checked; save('camp5.elec', state.needElec); state.shown = 10; render(); });
  $('needCar').addEventListener('change', e => { state.needCar = e.target.checked; save('camp5.car', state.needCar); state.shown = 10; render(); });
  $('tent').addEventListener('input', e => { const v = parseFloat(e.target.value); state.tent = isFinite(v) && v > 0 ? v : null; save('camp5.tent', state.tent); render(); });

  // ── 데이터 불러오기 ──
  async function fetchChunk(c) {
    let lastErr;
    for (let t = 0; t < 2; t++) {
      const ac = new AbortController(), timer = setTimeout(() => ac.abort(), 10000);
      try {
        const res = await fetch(buildForecastUrl(c), { signal: ac.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json(); clearTimeout(timer);
        const arr = Array.isArray(data) ? data : [data];
        if (arr.length !== c.length) throw new Error('size');
        return arr;
      } catch (e) { clearTimeout(timer); lastErr = e; await new Promise(r => setTimeout(r, 800 * (t + 1))); }
    }
    throw lastErr;
  }
  async function fetchForecasts(points) {
    const out = [];
    for (let i = 0; i < points.length; i += 40) out.push(...await fetchChunk(points.slice(i, i + 40)));
    return out;
  }
  function sigOf(points) { return points.length + ':' + points[0].lat + ',' + points[points.length - 1].lon; }
  function cachedForecasts() {
    const c = load('camp5.wx', null), today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    if (c && c.sig === sigOf(state.points) && Array.isArray(c.d) && c.d[0] && c.d[0].daily && c.d[0].daily.time.slice(-1)[0] >= today) return c;
    return null;
  }
  async function freshForecasts() {
    const d = await fetchForecasts(state.points); state.wxTime = Date.now(); state.stale = false;
    save('camp5.wx', { sig: sigOf(state.points), t: state.wxTime, d }); return d;
  }
  async function loadCamps() {
    try {
      const res = await fetch('camps.json'); if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json(); return j.c.map(deriveSite);
    } catch (e) { return []; }
  }
  function applyForecasts(d) {
    state.forecasts = d; state.dates = d[0].daily.time;
    const sd = load('camp5.days', null), sm = load('camp5.mode', 'trip'), sp = load('camp5.preset', null);
    const keep = Array.isArray(sd) ? sd.filter(x => x >= state.dates[0]) : [];
    if (state.selected.length && state.selected.every(x => state.dates.includes(x))) { /* 지금 고른 날 유지 */ }
    else if (keep.length && keep.length === sd.length) { state.selected = keep; state.mode = sm; state.preset = sp; } else applyDefaultDay();
    render(); if (state.tab !== 'reco') setTab(state.tab); if ($('q').value) doSearch();
  }
  async function start(force) {
    try {
      if (!state.points.length) {
        showStatus('캠핑장을 불러오는 중이에요', 'load');
        const gen = await loadCamps();
        state.all = SITES.concat(gen); state.points = buildPoints(SITES, gen);
      }
      const c = cachedForecasts();
      if (c && !state.forecasts) { state.wxTime = c.t; applyForecasts(c.d); }           // 저장해 둔 날씨로 먼저 바로 보여줘요
      if (!state.forecasts) showStatus('날씨를 불러오는 중이에요', 'load');
      if (force === true || !c || Date.now() - c.t >= 2 * 3600 * 1000) {
        try { applyForecasts(await freshForecasts()); }
        catch (e) { if (!state.forecasts) throw e; state.stale = true; renderHome(); }   // 새로 못 받아도 저장본으로 계속 써요
      }
    } catch (e) { if (!state.forecasts) showStatus('날씨를 못 불러왔어요. 아래 버튼을 눌러 다시 해보세요', 'err', true); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && state.forecasts && state.wxTime && Date.now() - state.wxTime > 2 * 3600 * 1000) start(true); else if (!document.hidden) renderHome(); });

  const sh = load('camp5.home', null); if (sh && isFinite(sh.lat) && isFinite(sh.lon) && sh.name) { HOME.name = sh.name; HOME.lat = sh.lat; HOME.lon = sh.lon; }
  { const o = load('camp5.km', 250), m = load('camp5.min', null); state.maxMin = [0, 60, 120, 180].includes(m) ? m : o >= 220 ? 0 : o >= 130 ? 180 : o >= 60 ? 120 : 60; } // 예전 km 설정은 시간으로 옮겨요
  state.needElec = load('camp5.elec', false); state.needCar = load('camp5.car', false);
  state.tent = load('camp5.tent', null); state.fav = load('camp5.fav', []); state.check = load('camp5.check', {}); state.mine = load('camp5.mine', []);
  if (!Array.isArray(state.mine)) state.mine = [];
  const sc = load('camp5.concept', 'family'); state.concept = CONCEPTS.some(c => c.id === sc) ? sc : 'family';
  const sk = load('camp5.kind', 'tent'); state.kind = KINDS.some(k => k.id === sk) ? sk : 'tent';
  $('needElec').checked = state.needElec; $('needCar').checked = state.needCar; if (state.tent) $('tent').value = state.tent;
  renderControls(); renderHome(); renderMore(); updateFavNum();
  start();
})();
