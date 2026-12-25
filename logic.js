// ==LOGIC-START==
const HOME = { name: '진해', lat: 35.13, lon: 128.66 };
// v=가성비 s=경치 q=한적함 f=편의 a=가을풍경 z=바다 k=아이 놀거리 (1~5, 추정) / car=y(차 옆 설치) p(주차장에서 조금 걸음) n(차 못 들어감) / elec=y(전기 확인) / deck=데크 짧은 변(m)
// wk=평일 요금이 더 쌈 / ver=안내 페이지에서 요금·시설 확인 / fs=숲나들e 예약 / unsure=재개방 등 확인 필요
const SITES = [
  { id:'odosan', n:'오도산자연휴양림', area:'합천', lat:35.58, lon:128.03, kind:'forest', fs:true, v:5,s:4,q:4,f:4,a:3,z:1,k:4, car:'p', ver:true, tel:'055-930-3733',
    price:'1박 10,000원 (주중·주말 같음)', blurb:'해발 1,134m 오도산 자락의 데크 80면 휴양림이에요.',
    pros:['계곡과 자연 물놀이장이 있어요','샤워장과 화장실이 깨끗하다고 소개돼요','하부 데크는 차가 들어가요'],
    cons:['상부 데크는 주차 후 20~50m를 걸어야 해요','반려동물은 못 들어가요'] },
  { id:'baekmudong', n:'지리산 백무동야영장', area:'함양', lat:35.33, lon:127.68, kind:'knps', v:5,s:5,q:3,f:2,a:5,z:1,k:1, car:'n', ver:true, wk:true, tel:'055-963-1260',
    price:'주중 7,000원 / 주말·성수기 9,000원', blurb:'지리산 국립공원 백무동 계곡 입구, 데크 20개와 노지 27개예요.',
    pros:['한신계곡과 등산로가 가까워요','요금이 아주 저렴해요'],
    cons:['차가 못 들어가고 주차 후 짐을 직접 날라야 해요','전기가 안 되는 자리가 있어요','아이와 첫 캠핑으로는 힘들어요'] },
  { id:'daeunsan', n:'대운산자연휴양림', area:'양산', lat:35.41, lon:129.17, kind:'forest', v:5,s:3,q:3,f:3,a:3,z:1,k:2, elec:'y', ver:true, unsure:true,
    price:'일반 데크 10,000원 / 전기 데크 15,000원 (주차비 별도)', blurb:'데크 101면으로 자리가 많은 양산 휴양림이에요.',
    pros:['전기 데크가 있어요(연장선 필요)','맑은 계곡과 등산로가 있어요'],
    cons:['야영장 보완공사가 9/30까지였어요. 다시 열었는지 확인하세요','숯불이 전면 금지예요','안내에 샤워 시설 정보가 없어요','입실 12시, 퇴실 11시예요'] },
  { id:'unmun', n:'국립 운문산자연휴양림', area:'청도', lat:35.66, lon:128.96, kind:'forest', fs:true, v:5,s:4,q:4,f:2,a:5,z:1,k:2, car:'p', elec:'y', deck:3.6, ver:true,
    price:'4,000~7,000원대 (2022년 안내 기준) + 차량 입장료 1,500~3,000원', blurb:'국립 휴양림, 데크 34면. 영남알프스 운문산 쪽이라 가을 풍경이 좋은 권역이에요.',
    pros:['전기 사이트가 있어요(+2,000원)','도로 옆이라 가기 쉬워요','가지산온천이 가까워요'],
    cons:['데크가 3.6m 정도라 큰 텐트는 안 들어가요','샤워장·온수 안내가 없어요','화로대는 산불조심기간에 못 써요','매주 화요일 휴무예요'] },
  { id:'jiri-forest', n:'국립 지리산자연휴양림', area:'함양', lat:35.37, lon:127.66, kind:'forest', fs:true, v:5,s:5,q:5,f:3,a:5,z:1,k:3, ver:true, tel:'055-963-8133',
    price:'4,000원 안내 (단위 표기 없음, 확인 필요)', blurb:'지리산권 국립 휴양림이에요. 야영 데크는 14면뿐이라 자리가 적어요.',
    pros:['지리산권이라 가을 단풍이 좋아요','물놀이장, 어린이놀이터, 체력단련시설이 소개돼요'],
    cons:['자리가 적어요','전기·샤워 정보가 없어요','반려동물은 못 들어가요'] },
  { id:'yongchu-auto', n:'함양 용추 오토캠핑장', area:'함양', lat:35.65, lon:127.78, kind:'auto', v:4,s:4,q:4,f:3,a:4,z:1,k:3, car:'y', ver:true, wk:true, tel:'055-962-2943',
    price:'평상시 주중 16,200~27,000원 / 주말 32,000원, 차량 추가 3,000원', blurb:'용추계곡 옆 자동차 야영장 28면이에요. 사이트가 5×7m로 차 옆에 텐트를 쳐요.',
    pros:['차를 사이트에 대고 바로 설치해요','계곡 물놀이, 낚시, 산책로가 있어요','4~6월 평일 40% 할인, 연박 할인이 있어요'],
    cons:['전기·샤워 정보가 안내에 없어요','주말 요금이 32,000원이에요'] },
  { id:'yongchu-forest', n:'용추자연휴양림', area:'함양', lat:35.66, lon:127.77, kind:'forest', v:4,s:4,q:4,f:3,a:4,z:1,k:3, ver:true,
    price:'요금 안내 없음 (현장·전화로 확인)', blurb:'함양 용추계곡의 공립 휴양림이에요.',
    pros:['용추폭포와 전망대, 산책로가 있어요','어린이놀이터, 간이 물놀이장, 취사장, 급수대가 있어요'],
    cons:['현장 예약이에요','반려동물은 못 들어가요'] },
  { id:'wolasan', n:'월아산자연휴양림', area:'진주', lat:35.13, lon:128.18, kind:'forest', v:3,s:3,q:3,f:3,a:2,z:1,k:5, ver:true, tel:'055-746-3673',
    price:'일반 데크 주중 20,000원 / 주말 24,000원', blurb:'월아산 우드랜드 안에 있어서 아이 놀거리가 많아요.',
    pros:['짚 코스터, 네트 놀이, 유아숲체험원, 목공 체험이 있어요','온라인 실시간 예약이에요'],
    cons:['일반 데크가 5면뿐이에요','전기·샤워 정보가 없어요','반려동물은 못 들어가요'] },
  { id:'hwawangsan', n:'화왕산자연휴양림', area:'창녕', lat:35.53, lon:128.52, kind:'forest', v:5,s:4,q:3,f:2,a:5,z:1,k:4, ver:true, tel:'055-533-2332',
    price:'5,000원 (단위 표기 없음, 확인 필요)', blurb:'창녕 화왕산 자락, 데크 7면의 작은 휴양림이에요.',
    pros:['요금이 아주 싸요','어린이놀이터, 트램펄린, 물놀이장, 다목적운동장이 있어요','정상 전망대까지 걸어서 20분 정도, 가을 억새로 유명한 산이에요'],
    cons:['전화로 예약해야 해요','전기·샤워가 없어요','반려동물은 못 들어가요'] },
  { id:'naru', n:'의령 나루캠프', area:'의령', lat:35.32, lon:128.30, kind:'auto', v:3,s:2,q:3,f:5,a:1,z:1,k:4, car:'y', elec:'y', ver:true,
    price:'오토캠핑 주중 40,000원 (주말 요금은 확인 필요)', blurb:'남강 쪽 자동차 야영장 16면이에요. 사이트가 10×10m로 넓어요.',
    pros:['사이트마다 전기를 쓸 수 있어요','샤워장과 화장실이 있어요','잔디구장, 자전거 무료 대여, 여름 데크 수영장이 있어요','반려동물 동반이 돼요(목줄)'],
    cons:['개수대와 놀이터는 없다고 나와요','주말 요금을 확인해야 해요'] },
  { id:'namhae-pb', n:'국립 남해편백자연휴양림', area:'남해', lat:34.79, lon:127.93, kind:'forest', fs:true, v:4,s:4,q:4,f:3,a:2,z:3,k:3, ver:true,
    price:'공공 요금 (방문 전 확인)', blurb:'국립 휴양림, 야영 20면. 편백숲과 남해 바다 쪽 풍경을 같이 즐기는 곳이에요.' },
  { id:'hadong-pb', n:'하동편백자연휴양림', area:'하동', lat:35.09, lon:127.82, kind:'forest', v:4,s:4,q:4,f:3,a:3,z:2,k:3,
    price:'공공 요금 (방문 전 확인)', blurb:'하동 편백숲 휴양림. 야영 가능하다는 것만 확인했어요.' },
  { id:'gujaebong', n:'구재봉자연휴양림', area:'하동', lat:35.13, lon:127.77, kind:'forest', v:4,s:3,q:4,f:3,a:2,z:1,k:3,
    price:'공공 요금 (방문 전 확인)', blurb:'하동 공립 휴양림. 야영 가능하다는 것만 확인했어요.' },
  { id:'jagulsan', n:'자굴산자연휴양림', area:'의령', lat:35.46, lon:128.27, kind:'forest', v:4,s:3,q:4,f:3,a:3,z:1,k:3,
    price:'공공 요금 (방문 전 확인)', blurb:'의령 공립 휴양림. 야영 가능하다는 것만 확인했어요.' },
  { id:'dorae', n:'밀양도래재자연휴양림', area:'밀양', lat:35.45, lon:128.98, kind:'forest', v:4,s:3,q:4,f:3,a:3,z:1,k:3,
    price:'공공 요금 (방문 전 확인)', blurb:'밀양 공립 휴양림. 야영 가능하다는 것만 확인했어요.' },
  { id:'wondong', n:'원동자연휴양림', area:'양산', lat:35.40, lon:128.99, kind:'forest', v:3,s:3,q:3,f:3,a:3,z:1,k:3,
    price:'요금 (방문 전 확인)', blurb:'양산 원동 휴양림(민간 운영). 야영 가능하다는 것만 확인했어요.' },
  { id:'sinbul', n:'국립 신불산자연휴양림', area:'울주', lat:35.55, lon:129.02, kind:'forest', fs:true, v:4,s:5,q:3,f:3,a:5,z:2,k:2, ver:true,
    price:'공공 요금 (방문 전 확인)', blurb:'국립 휴양림, 야영 17면. 영남알프스 신불산 쪽이라 가을 억새로 유명한 권역이에요.' },
  { id:'tohamsan', n:'토함산자연휴양림', area:'경주', lat:35.80, lon:129.34, kind:'forest', v:4,s:3,q:3,f:3,a:4,z:2,k:3,
    price:'공공 요금 (방문 전 확인)', blurb:'경주 공립 휴양림. 야영 가능하다는 것만 확인했어요.' },
  { id:'geumsan', n:'남해 금산 오토캠핑장', area:'남해', lat:34.76, lon:127.99, kind:'auto', v:3,s:5,q:3,f:3,a:2,z:4,k:3, car:'y', ver:true,
    price:'약 50,000원 (예약 사이트 표기)', blurb:'계곡이 있고 보리암 상사암이 보여요. 상주은모래비치까지 차로 4분이에요.' },
  { id:'solseom', n:'사천 솔섬오토캠핑장', area:'사천', lat:34.93, lon:127.99, kind:'auto', v:3,s:5,q:3,f:3,a:1,z:5,k:3, tel:'055-854-0404',
    price:'요금은 예약 페이지에서 확인', blurb:'바다 전망과 일몰이 보이는 해안 캠핑장이에요. 별주부전 테마파크가 가까워요. 요금과 시설은 아직 확인하지 못했어요.' },
  { id:'together', n:'거제 포게더카라반', area:'거제', lat:34.88, lon:128.62, kind:'glamp', v:2,s:4,q:2,f:5,a:1,z:5,k:5, ver:true,
    price:'약 8.4만원~ (예약 사이트 표기)', blurb:'오션뷰 카라반 18대. 카페, 수영장, 갯벌 체험이 있어요.' },
  { id:'seolli', n:'남해 설리와카라반', area:'남해', lat:34.80, lon:127.92, kind:'glamp', v:2,s:5,q:3,f:5,a:1,z:5,k:3, ver:true,
    price:'가격은 예약 사이트에서 확인', blurb:'전 객실 오션뷰. 설리해수욕장까지 차로 2분이에요.' },
  { id:'bluebeach', n:'고성 블루비치 글램핑', area:'고성', lat:34.97, lon:128.32, kind:'glamp', v:3,s:3,q:2,f:5,a:1,z:5,k:4, ver:true,
    price:'약 7.4~7.9만원 (예약 사이트 표기)', blurb:'바다 수영장과 앞바다 낚시가 있어요.' },
  { id:'solsol', n:'합천 솔솔리조트 카라반', area:'합천', lat:35.57, lon:128.17, kind:'glamp', v:3,s:3,q:3,f:5,a:3,z:1,k:4, ver:true,
    price:'약 6.6~7만원 (예약 사이트 표기)', blurb:'맑은 계곡과 수영장, 바비큐·불멍이 있어요.' },
  { id:'lead', n:'합천 리드글램핑', area:'합천', lat:35.53, lon:128.05, kind:'glamp', v:1,s:5,q:3,f:5,a:3,z:1,k:3, ver:true,
    price:'약 14~15만원 (예약 사이트 표기)', blurb:'합천호 앞 글램핑. 호수와 산이 보여요.' },
  { id:'tamseum', n:'밀양 탐스팜 카라반파크', area:'밀양', lat:35.50, lon:128.75, kind:'glamp', v:2,s:4,q:3,f:5,a:3,z:1,k:4, ver:true,
    price:'약 12~16만원 (예약 사이트 표기)', blurb:'계곡 옆 원목 카라반. 수영장이 있어요.' }
];
const PRICES = /*PRICES*/{};
SITES.forEach(applyPrice);
// 차크닉 명소·노지 캠핑지(직접 조사). k: 'picnic'|'wild'
const SPOTS = /*SPOTS*/[];
function deriveSpot(p, i) {
  const water = p.view === 'sea' || p.view === 'river' || p.view === 'lake';
  return { id: (p.k === 'wild' ? 'w' : 'p') + i, n: p.n, area: p.area, lat: p.lat, lon: p.lon, approx: !!p.approx, kind: p.k,
    v: 5, s: water ? 4 : 3, q: 3, f: p.wc ? 3 : 2, k: p.kids ? 4 : 2, a: p.view === 'mountain' ? 3 : 2, z: p.view === 'sea' ? 5 : 1,
    car: 'y', pn: p.won === null || p.won === undefined ? undefined : p.won, price: p.fee || '', wc: p.wc, tentOk: p.tent, cookOk: p.cook, fire: p.fire === 'no' ? 0 : undefined,
    ban: p.st === 'banned', gray: p.st === 'gray', allowed: p.st === 'allowed', kidsNote: p.kids || '', season: p.season || '', blurb: p.note || '', psrc: p.src || '', spot: true };
}
SPOTS.forEach((p, i) => SITES.push(deriveSpot(p, i)));
const CONCEPTS = [
  { id:'family',  icon:'family', label:'가족', desc:'첫 캠핑에 편한 곳. 차 옆 설치, 편의시설, 놀이터' },
  { id:'all',     icon:'star', label:'종합', desc:'가격, 경치, 한적함, 편의를 골고루' },
  { id:'value',   icon:'coin', label:'가성비', desc:'싼 곳 먼저, 평일이면 더 유리해요', field:'v' },
  { id:'scenic',  icon:'mountain', label:'경치', desc:'산, 계곡, 바다 풍경', field:'s' },
  { id:'quiet',   icon:'moonstar', label:'한적·별', desc:'조용하고 어두운 곳', field:'q' },
  { id:'comfort', icon:'plug', label:'편의', desc:'샤워와 전기가 편한 곳', field:'f' },
  { id:'autumn',  icon:'leaf', label:'단풍', desc:'단풍과 억새 명소', field:'a' },
  { id:'sea',     icon:'wave', label:'바다', desc:'바다 가까운 곳', field:'z' }
];
// 연휴는 예보가 아직 없어서(약 2주 전부터 나와요) 날씨 없이 조건만으로 골라줘요
const HOLIDAYS = [
  { label:'성탄 연휴 12/25~27', dates:['2026-12-25','2026-12-26','2026-12-27'] },
  { label:'새해 연휴 1/1~3', dates:['2027-01-01','2027-01-02','2027-01-03'] },
  { label:'삼일절 연휴 2/27~3/1', dates:['2027-02-27','2027-02-28','2027-03-01'] }
];
const DOW = ['일', '월', '화', '수', '목', '금', '토'];

// ── 공공자료 캠핑장(camps.json) → 앱에서 쓰는 모양으로 바꾸기 ──
// 별점은 자료에 있는 시설·환경 정보로 계산한 추정치예요(후기 아님)
function seasonBit(dateStr) { const m = Number(dateStr.slice(5, 7)); return m >= 3 && m <= 5 ? 1 : m >= 6 && m <= 8 ? 2 : m >= 9 && m <= 11 ? 4 : 8; }
// 요금: PRICES[id] = { n: 1박 최저(원), d: 당일 이용(원), t: 요금 설명, src: 'official'|'booking'|'blog' }
function applyPrice(site) {
  const p = PRICES[site.id];
  if (!p) { // 직접 조사한 값이 없으면 공개 자료 요금 [최저, 최고, 운영자 확인 1/후기 0]
    const w = site.fee; if (!w) return site;
    site.pn = w[0]; site.guess = !w[2]; site.psrc = w[2] ? 'booking' : 'blog';
    site.price = '1박 ' + wonText(w[0]) + (w[1] > w[0] ? '~' + wonText(w[1]) : '');
    return site;
  }
  if (p.n) site.pn = p.n; if (p.d) site.pd = p.d; if (p.t) site.price = p.t;
  site.psrc = p.src || '';
  return site;
}
function wonText(w) {
  if (w >= 10000) { const m = Math.round(w / 1000) / 10; return m + '만원'; }
  return Math.round(w / 1000) + '천원';
}
// 목록에 한 줄로 찍는 요금. known=false면 금액을 모르는 곳(운영 주체만 알려줘요)
function priceLine(site, mode) {
  if (isSpot(site.kind)) {
    if (site.ban) return { text: '야영·취사 금지', known: false };
    if (site.pn === 0) return { text: '무료', known: true };
    if (site.pn) return { text: (site.kind === 'picnic' ? '주차 ' : '1박 ') + wonText(site.pn), known: true };
    return { text: '요금 미확인', known: false };
  }
  if (mode === 'day' && site.pd) return { text: '당일 ' + wonText(site.pd), known: true };
  if (site.pn && site.guess) return { text: '1박 약 ' + wonText(site.pn) + ' (후기)', known: true };
  if (site.pn) return { text: '1박 ' + wonText(site.pn) + '부터', known: true };
  const pub = site.op === 'N' || site.kind === 'knps' ? '국립' : site.op === 'F' || site.kind === 'forest' ? '휴양림' : site.op === 'L' ? '공공' : '';
  return { text: pub ? pub + ' · 저렴한 편' : '요금 미확인', known: false };
}
// 당일치기는 금액이 중요해서 점수에 넣어요. 금액을 모르면 운영 주체(국립·공공·민간)로 어림해요
function priceScore(site, mode) {
  if (isSpot(site.kind)) return site.pn === 0 ? 100 : site.pn ? (site.pn <= 5000 ? 92 : site.pn <= 10000 ? 85 : 70) : 75;
  const w = mode === 'day' && site.pd ? site.pd : site.pn;
  if (w && !site.guess) return w <= 10000 ? 100 : w <= 20000 ? 88 : w <= 30000 ? 72 : w <= 40000 ? 55 : w <= 60000 ? 35 : 12;
  if (w) return w <= 30000 ? 60 : w <= 45000 ? 48 : w <= 60000 ? 35 : 15; // 후기 요금은 덜 믿고 점수 차이를 작게
  return site.v >= 5 ? 78 : site.v >= 4 ? 68 : site.v >= 3 ? 42 : 22;
}
function deriveSite(c) {
  const has = (str, ch) => !!str && str.indexOf(ch) >= 0;
  const clamp = x => Math.max(1, Math.min(5, Math.round(x)));
  const ty = c.ty || 'g', am = c.am || '', ev = c.ev || '', th = c.th || '';
  const tentOk = has(ty, 'a') || has(ty, 'g');
  const kind = c.op === 'F' ? 'forest' : c.op === 'N' ? 'knps' : !tentOk ? 'glamp' : has(ty, 'a') ? 'auto' : 'camp';
  const n = c.ct || 0;
  const v = c.op === 'N' ? 5 : (c.op === 'F' || c.op === 'L') ? 4 : kind === 'glamp' ? 2 : 3;
  const s = clamp(3 + (/[mvbli]/.test(ev) ? 1 : 0) + (/[ast]/.test(th) ? 1 : 0) - (ev === 'u' ? 1 : 0));
  const q = clamp((n === 0 ? 3 : n <= 20 ? 5 : n <= 40 ? 4 : n <= 80 ? 3 : 2) - (has(ev, 'u') ? 1 : 0));
  const f = clamp(2 + (has(am, 'h') ? 1 : 0) + ((c.sh || 0) > 0 ? 1 : 0) + (has(am, 'm') ? 1 : 0) + (has(am, 'e') ? 0.5 : 0));
  const k = clamp(2 + (has(am, 'p') ? 1 : 0) + (has(am, 'w') ? 1 : 0) + (has(am, 't') ? 0.5 : 0) + (has(am, 'x') ? 0.5 : 0));
  const a = has(th, 'a') ? 5 : /[mvf]/.test(ev) ? 3 : 2;
  const z = has(ev, 'b') ? 5 : has(ev, 'i') ? 4 : has(ev, 'l') ? 3 : has(ev, 'r') ? 2 : 1;
  return applyPrice({ id: c.i, dt: c.t, fee: c.w, n: c.n, area: (c.d ? c.d + ' ' : '') + c.s, lat: c.y, lon: c.x, kind, v, s, q, f, a, z, k,
    car: has(ty, 'a') ? 'y' : undefined, elec: has(am, 'e') ? 'y' : undefined, tel: /^[0-9\-]{9,}$/.test(c.tel || '') ? c.tel : '', hp: c.hp || '', bk: c.bk || '',
    est: true, op: c.op, seasons: c.se || 0, pets: c.pt, am, ct: c.ct || 0, gl: c.gl || 0, fire: c.fr, blurb: c.ln || '' });
}
// 날씨는 가까운 곳끼리 묶어서(0.3° ≈ 30km) 한 번에 가져와요. 직접 확인한 곳은 각자 따로.
function buildPoints(curated, generic) {
  const points = [];
  curated.forEach(s => { s.wx = points.length; points.push({ lat: s.lat, lon: s.lon }); });
  const cells = new Map();
  generic.forEach(s => {
    const key = Math.round(s.lat / 0.3) + ',' + Math.round(s.lon / 0.3);
    let c = cells.get(key); if (!c) { c = { sites: [], la: 0, lo: 0 }; cells.set(key, c); }
    c.sites.push(s); c.la += s.lat; c.lo += s.lon;
  });
  cells.forEach(c => {
    const idx = points.length;
    points.push({ lat: Math.round(c.la / c.sites.length * 100) / 100, lon: Math.round(c.lo / c.sites.length * 100) / 100 });
    c.sites.forEach(s => { s.wx = idx; });
  });
  return points;
}

function haversineKm(aLat, aLon, bLat, bLon) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad, dLon = (bLon - aLon) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
// 직선거리로 어림할 때만 써요(실제 길 약 1.35배, 가까울수록 느리게)
// 출발지별 실제 내비 시간(미리 계산해 둔 값, 분). 순서는 DRIVE_CITY와 같아요. 없으면 거리로 어림해요
const DRIVE_CITY = [['진해', 35.13, 128.66], ['창원', 35.228, 128.681], ['김해', 35.228, 128.889], ['부산', 35.18, 129.075], ['양산', 35.335, 129.037], ['울산', 35.538, 129.311],
  ['진주', 35.18, 128.108], ['거제', 34.88, 128.621], ['대구', 35.871, 128.601], ['포항', 36.019, 129.343], ['광주', 35.16, 126.851], ['대전', 36.35, 127.385], ['서울', 37.566, 126.978]];
const TIMES = /*TIMES*/{};
function driveTime(site, home, km) {
  const t = site.dt || TIMES[site.id]; const far = Math.max(5, Math.round(driveMinutes(km) * 1.1 / 5) * 5);
  if (!t) return far;
  let best = -1, bd = 1e9;
  DRIVE_CITY.forEach((c, i) => { const d = haversineKm(home.lat, home.lon, c[1], c[2]); if (t[i] && d < bd) { bd = d; best = i; } });
  if (best < 0 || bd > 40) return far;
  if (bd < 4) return t[best];
  if (km < bd) return far; // '내 위치'가 도시보다 캠핑장에 더 가까우면 도시 기준이 안 맞아요
  const c = DRIVE_CITY[best], diff = driveMinutes(km) - driveMinutes(haversineKm(c[1], c[2], site.lat, site.lon));
  return Math.max(5, Math.round((t[best] + diff * 0.8) / 5) * 5);
}
function driveMinutes(km) { return 3 + km * 1.35 / (30 + Math.min(45, km * 0.5) + Math.max(0, Math.min(12, (km - 120) / 10))) * 60; }
function dowOf(dateStr) { return new Date(dateStr + 'T00:00:00Z').getUTCDay(); }
function dayLabel(dateStr) { const p = dateStr.split('-').map(Number); return DOW[dowOf(dateStr)] + ' ' + p[1] + '/' + p[2]; }
function weatherInfo(code) {
  if (code === 0) return ['sun', '맑음'];
  if (code === 1 || code === 2) return ['partly', '대체로 맑음'];
  if (code === 3) return ['cloud', '흐림'];
  if (code === 45 || code === 48) return ['fog', '안개'];
  if (code >= 51 && code <= 57) return ['drizzle', '이슬비'];
  if (code >= 61 && code <= 67) return ['rain', '비'];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['snow', '눈'];
  if (code >= 80 && code <= 82) return ['rain', '소나기'];
  if (code >= 95) return ['thunder', '뇌우'];
  return ['cloud', '흐림'];
}
// 당일치기(day)는 밤을 안 보내니 밤 기온은 안 보고, 낮이 너무 추운지만 봐요
function scoreDay(d, mode) {
  let s = 100; const why = [];
  const pop = d.pop ?? 0, mm = d.rain ?? 0, wind = d.wind ?? 0;
  s -= Math.min(45, pop * 0.3) + Math.min(30, mm * 3);
  if (pop >= 40 || mm >= 1) why.push('비 ' + Math.round(pop) + '%');
  if (wind > 25) { s -= Math.min(30, (wind - 25) * 1.5); why.push('바람 ' + Math.round(wind) + 'km/h'); }
  if (mode === 'day') { if (d.tmax < 8) { s -= Math.min(20, (8 - d.tmax) * 2); why.push('낮 ' + Math.round(d.tmax) + '°'); } }
  else if (d.tmin < 3) { s -= Math.min(25, (3 - d.tmin) * 4); why.push('밤 ' + Math.round(d.tmin) + '°'); }
  else if (d.tmin < 8) { s -= (8 - d.tmin) * 1.5; }
  if (d.tmax > 30) { s -= Math.min(15, (d.tmax - 30) * 3); why.push('낮 ' + Math.round(d.tmax) + '°'); }
  if (d.code >= 95) s -= 30;
  if ((d.code >= 71 && d.code <= 77) || d.code === 85 || d.code === 86) s -= 25;
  return { score: Math.max(0, Math.min(100, Math.round(s))), why };
}
function band(score) { return score >= 75 ? ['좋음', 'good'] : score >= 55 ? ['보통', 'mid'] : ['아쉬움', 'bad']; }
function buildDays(daily) {
  return daily.time.map((t, i) => ({
    date: t, code: daily.weather_code[i], tmax: daily.temperature_2m_max[i], tmin: daily.temperature_2m_min[i],
    rain: daily.precipitation_sum[i], pop: daily.precipitation_probability_max[i], wind: daily.wind_speed_10m_max[i],
    sunset: daily.sunset && daily.sunset[i] ? String(daily.sunset[i]).slice(11, 16) : null
  }));
}
const pct = x => (x - 1) / 4 * 100;
function easyScore(site) { return site.car === 'y' ? 100 : site.car === 'p' ? 70 : site.car === 'n' ? 0 : 40; }
function fitScore(site, concept, hasWeekday) {
  switch (concept) {
    case 'family':  return pct(site.f) * 0.3 + pct(site.k) * 0.3 + easyScore(site) * 0.25 + pct(site.v) * 0.15;
    case 'value':   return pct(site.v) * 0.9 + (hasWeekday && site.wk ? 10 : 0);
    case 'scenic':  return pct(site.s);
    case 'quiet':   return pct(site.q);
    case 'comfort': return pct(site.f);
    case 'autumn':  return pct(site.a);
    case 'sea':     return pct(site.z);
    default:        return pct(site.v) * 0.3 + pct(site.s) * 0.3 + pct(site.q) * 0.2 + pct(site.f) * 0.2;
  }
}
const dayCache = new WeakMap();
function daysFor(fc) { let d = dayCache.get(fc); if (!d) { d = buildDays(fc.daily); dayCache.set(fc, d); } return d; }
const isSpot = kind => kind === 'picnic' || kind === 'wild';
function kindOk(kind, kf) {
  if (kf === 'all') return true;
  if (kf === 'picnic') return isSpot(kind);
  if (isSpot(kind)) return false;
  return kf === 'glamp' ? kind === 'glamp' : kf === 'forest' ? (kind === 'forest' || kind === 'knps') : kind !== 'glamp';
}
// opts: { maxKm, concept, kindFilter:'tent'|'forest'|'glamp'|'all', mode:'trip'|'day'|'late', needElec, needCar, tent, filter(site) }
// 비 예보가 있으면 어떤 컨셉이든 45점 이하로 눌러서, 비 안 오는 곳이 항상 위로 와요
function rankSites(forecasts, sites, selectedDates, opts) {
  const baseMode = opts.mode || 'trip';
  const kf = opts.kindFilter || (opts.includeGlamp ? 'all' : 'tent');
  const hasWeekday = selectedDates.some(d => { const w = dowOf(d); return w >= 1 && w <= 4; });
  const bits = selectedDates.map(seasonBit);
  const out = [];
  sites.forEach((s, idx) => {
    if (opts.filter && !opts.filter(s)) return;
    if (!kindOk(s.kind, kf)) return;
    const mode = s.kind === 'picnic' ? 'day' : baseMode; // 차크닉은 며칠을 골라도 당일 기준으로 봐요
    if (s.ban && !opts.filter) return; // 야영 금지로 바뀐 곳은 추천에 안 넣고, 이름으로 찾을 때만 경고와 함께 보여줘요
    if (opts.needElec && s.elec !== 'y') return;
    if (opts.needCar && !(s.car === 'y' || s.car === 'p')) return;
    if (s.seasons && bits.some(b => !(s.seasons & b))) return; // 그 계절에 안 여는 곳
    const km = haversineKm(HOME.lat, HOME.lon, s.lat, s.lon);
    if (km > opts.maxKm) return;
    const fc = forecasts[s.wx !== undefined ? s.wx : idx]; if (!fc || !fc.daily) return;
    const days = daysFor(fc).filter(d => selectedDates.includes(d.date));
    const noWx = days.length === 0;
    const scored = days.map(d => Object.assign({}, d, scoreDay(d, mode)));
    let W = 60, rainy = false;
    if (!noWx) {
      const avg = scored.reduce((a, d) => a + d.score, 0) / scored.length;
      const worst = Math.min(...scored.map(d => d.score));
      W = avg * 0.7 + worst * 0.3;
      rainy = scored.some(d => (d.pop ?? 0) >= 60 || (d.rain ?? 0) >= 5);
    }
    const fit = fitScore(s, opts.concept, hasWeekday);
    const min = driveTime(s, HOME, km), scale = mode === 'day' ? 150 : mode === 'late' ? 180 : 280; // 거리는 실제 걸리는 시간(분)으로 따져요
    const distScore = 100 - Math.min(100, min / scale * 100);
    let total;
    if (mode === 'day') total = W * 0.35 + fit * 0.3 + distScore * 0.2 + priceScore(s, mode) * 0.15;
    else if (mode === 'late') total = W * 0.4 + fit * 0.35 + distScore * 0.15 + easyScore(s) * 0.1;
    else total = W * 0.5 + fit * 0.4 + distScore * 0.1;
    if (s.unsure) total -= 10; // 재개방 등 확인이 안 된 곳은 1위로 올리지 않아요
    if (s.est) total -= 4;
    if (s.gray) total -= 8;    // 야영 허용 여부가 확인 안 된 노지     // 공공자료로만 아는 곳은, 직접 확인한 곳보다 살짝 뒤에 둬요
    let tentWarn = false;
    if (opts.tent && s.deck && opts.tent > s.deck) { total -= 15; tentWarn = true; }
    if (rainy) total = Math.min(total, 45);
    if (s.ban) total = 0;
    const sunset = (scored.find(d => d.sunset) || {}).sunset || null;
    out.push({ site: s, km: Math.round(km), min, score: Math.max(0, Math.round(total)), W: Math.round(W), fit: Math.round(fit),
      rainy, noWx, tentWarn, hasWeekday, mode, sunset, days: scored });
  });
  return out.sort((a, b) => b.score - a.score || a.min - b.min || a.km - b.km);
}
function driveText(min) { return '약 ' + driveRaw(min); }
function driveRaw(min) { const h = Math.floor(min / 60), m = min % 60; return (h ? h + '시간' : '') + (h && m ? ' ' : '') + (m || !h ? m + '분' : ''); }
const isSnow = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
function wetWord(r) { return r.days.some(d => isSnow(d.code)) ? '눈' : '비'; }
function weatherPhrase(r) {
  if (r.noWx) return { ic: 'calendar', t: '예보는 약 2주 전부터 나와요' };
  const maxPop = Math.max(...r.days.map(d => d.pop ?? 0));
  if (r.rainy) return { ic: 'umbrella', t: wetWord(r) + ' 소식 (최대 ' + Math.round(maxPop) + '%)' };
  if (maxPop <= 20) return { ic: 'sun', t: '비 걱정 없어요' };
  return { ic: 'partly', t: '비 가능성 낮아요 (' + Math.round(maxPop) + '%)' };
}
function inFireSeason(dateStr) {
  const p = dateStr.split('-').map(Number), m = p[1], d = p[2];
  return m === 11 || (m === 12 && d <= 15) || m === 2 || m === 3 || m === 4 || (m === 5 && d <= 15);
}
// 한 줄짜리 짧은 안내(아이콘 이름 + 핵심만)
function prepTips(r, selectedDates) {
  const tips = [], add = (ic, t) => tips.push({ ic, t });
  if (!r.noWx && r.mode !== 'day') {
    const tmin = Math.min(...r.days.map(d => d.tmin));
    const t = Math.round(tmin);
    if (tmin < 0) add('thermo', '밤 ' + t + '°. 겨울 침낭, 전기요, 핫팩을 챙기세요');
    else if (tmin < 5) add('thermo', '밤 ' + t + '°. 두꺼운 침낭과 전기요 (V2L로 가능)');
    else if (tmin < 10) add('thermo', '밤 ' + t + '°. 침낭, 담요, 내복');
    else if (tmin < 15) add('thermo', '밤 ' + t + '°. 가벼운 침낭이면 돼요');
  }
  if (!r.noWx) {
    const maxWind = Math.max(...r.days.map(d => d.wind ?? 0));
    const maxPop = Math.max(...r.days.map(d => d.pop ?? 0));
    if (maxWind >= 30) add('wind', '바람 ' + Math.round(maxWind) + 'km/h. 팩을 단단히, 에어텐트는 조심');
    if (maxPop >= 40) add('umbrella', '비가 올 수 있어요. 방수 타프와 여분 신발');
  }
  if (selectedDates.some(inFireSeason)) add('flame', '산불조심기간이라 숯불·화로대가 막힌 곳이 많아요. 전기나 가스로 조리하세요');
  if (r.sunset) {
    if (r.mode === 'late') add('sunset', '일몰 ' + r.sunset + '. 5시 출발이면 어두워서 차 옆 설치가 편해요');
    else if (r.mode !== 'day') add('sunset', '일몰 ' + r.sunset + '. 해 지기 1시간 전에 도착하세요');
    else add('sunset', '일몰 ' + r.sunset + '. 해 지기 전에 돌아오세요');
  }
  if (r.mode === 'day' && !r.site.spot) add('clock', '낮에만 쓸 때는 입실·퇴실 시간을 확인하세요');
  return tips;
}
function candidateWindows(dates) {
  const w = [];
  dates.forEach((d, i) => {
    const dw = dowOf(d), next = dates[i + 1];
    if (dw === 0) w.push({ label: dayLabel(d) + ' 당일', dates: [d], mode: 'day', bonus: 2 });
    if (dw === 6 && next && dowOf(next) === 0) w.push({ label: dayLabel(d) + ' ~ ' + dayLabel(next), dates: [d, next], mode: 'trip', bonus: 0 });
    if (dw === 0 && next && dowOf(next) === 1) w.push({ label: dayLabel(d) + ' ~ ' + dayLabel(next) + ' 체험학습', dates: [d, next], mode: 'trip', bonus: 1 });
  });
  return w;
}
function suggestDates(forecasts, sites, forecastDates, opts) {
  const res = [];
  candidateWindows(forecastDates).forEach(w => {
    const ranked = rankSites(forecasts, sites, w.dates, Object.assign({}, opts, { mode: w.mode }));
    if (!ranked.length) return;
    res.push({ label: w.label, dates: w.dates, mode: w.mode, score: ranked[0].score + w.bonus, top: ranked[0].site.n, rainy: ranked[0].rainy });
  });
  return res.sort((a, b) => b.score - a.score).slice(0, 4);
}
function presetDates(id, forecastDates, todayStr) {
  const sat = forecastDates.filter(d => dowOf(d) === 6), sun = forecastDates.filter(d => dowOf(d) === 0);
  const after = (d, dw) => forecastDates.find(x => x > d && dowOf(x) === dw);
  if (id === 'sunday') return sun[0] ? { dates: [sun[0]], mode: 'day' } : null;
  if (id === 'sat5') { const s = sat[0]; const u = s && after(s, 0); return s && u ? { dates: [s, u], mode: 'late' } : null; }
  if (id === 'sunmon') { const s = sun[0]; const m = s && after(s, 1); return s && m ? { dates: [s, m], mode: 'trip' } : null; }
  if (id === 'thisWknd' || id === 'nextWknd') {
    const s = sat[id === 'thisWknd' ? 0 : 1]; const u = s && after(s, 0);
    return s ? { dates: [s, u].filter(Boolean), mode: 'trip' } : null;
  }
  if (id === 'holiday') {
    const h = HOLIDAYS.find(x => x.dates[x.dates.length - 1] >= todayStr);
    return h ? { dates: h.dates, mode: 'trip', label: h.label } : null;
  }
  return null;
}
// 카드 버튼 4개: 검색 · 예약 · 길찾기 · 전화 (한 곳에 한 번씩만)
function actionsFor(site) {
  const q = s => 'https://search.naver.com/search.naver?query=' + encodeURIComponent(s);
  let book;
  if (site.bk) book = site.bk;
  else if (site.fs) book = 'https://www.foresttrip.go.kr/';
  else if (site.kind === 'knps') book = 'https://reservation.knps.or.kr/';
  else if (site.hp) book = site.hp;
  else book = q(site.n + ' 예약');
  return {
    search: q(site.n + (site.kind === 'picnic' ? ' 차크닉' : site.kind === 'wild' ? ' 노지 캠핑' : ' 캠핑장')),
    book,
    nav: site.approx ? 'https://map.kakao.com/link/search/' + encodeURIComponent(site.n) : 'https://map.kakao.com/link/to/' + encodeURIComponent(site.n) + ',' + site.lat + ',' + site.lon,
    tel: site.tel ? 'tel:' + site.tel.replace(/[^0-9]/g, '') : null
  };
}
function siteShareText(r, selectedDates, bookUrl) {
  const s = r.site, when = selectedDates.map(dayLabel).join(', ');
  const wx = r.days.map(d => dayLabel(d.date) + ' ' + weatherInfo(d.code)[1] + ' ' + Math.round(d.tmin) + '~' + Math.round(d.tmax) + '°').join(' / ');
  return [s.n + ' (' + s.area + ')', when + ' · ' + r.score + '점 · ' + HOME.name + '에서 ' + driveText(r.min), wx, priceLine(s, r.mode).known ? '요금: ' + priceLine(s, r.mode).text + ' (참고)' : '', bookUrl ? '예약: ' + bookUrl : ''].filter(Boolean).join('\n');
}
function buildForecastUrl(sites) {
  return 'https://api.open-meteo.com/v1/forecast?latitude=' + sites.map(s => s.lat).join(',') + '&longitude=' + sites.map(s => s.lon).join(',') +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunset&timezone=Asia%2FSeoul&forecast_days=16';
}
// ==LOGIC-END==
