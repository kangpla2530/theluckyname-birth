
/* ---------- tracking: dataLayer (GTM) / gtag (GA4 + Google Ads) ---------- */
window.dataLayer = window.dataLayer || [];
function track(event, params){
  params = params || {};
  window.dataLayer.push(Object.assign({event: event}, params));
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
}
document.addEventListener('click', function(e){
  var el = e.target.closest('[data-track]');
  if (el) track(el.dataset.track, {location: el.dataset.loc || '', package: el.dataset.pkg || ''});
});
var marks = {50:false, 90:false};
window.addEventListener('scroll', function(){
  var h = document.documentElement, pct = (h.scrollTop + innerHeight) / h.scrollHeight * 100;
  [50,90].forEach(function(m){ if(!marks[m] && pct >= m){ marks[m] = true; track('scroll_depth', {percent: m}); } });
}, {passive:true});
document.querySelectorAll('.faq details').forEach(function(d){
  d.addEventListener('toggle', function(){ if (d.open) track('faq_open', {question: d.querySelector('summary').textContent}); });
});

(function(v){ if (!v) return; var sent = false; v.addEventListener('play', function(){ if (!sent) { sent = true; track('video_play', {location: 'reviews'}); } }); })(document.getElementById('video'));

/* ---------- รูปจาก theluckyname.com: ถ้าโหลดไม่ได้ (เช่นในหน้าพรีวิว) แสดงกรอบแทนรูป ---------- */
document.addEventListener('error', function(e){
  var img = e.target;
  if (img.tagName !== 'IMG' || img.dataset.ph || img.src.indexOf('theluckyname.com') < 0) return;
  img.dataset.ph = '1';
  var label = img.closest('.fest') ? 'ภาพงาน MOM & BABY FESTIVAL' : 'ภาพรีวิวฤกษ์คลอด';
  img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#F2E7FB"/><rect x="12" y="12" width="376" height="376" rx="16" fill="none" stroke="#C9A8E6" stroke-width="3" stroke-dasharray="10 8"/><text x="200" y="196" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#6D0EB1">' + label + '</text><text x="200" y="230" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#5D5370">แสดงเมื่อติดตั้งบนเว็บไซต์</text></svg>');
}, true);

/* ---------- review images (จากหน้า theluckyname.com/birth-timing-service) ---------- */
(function(s){
  var imgs = [
    ['https://kangpla2530.github.io/theluckyname-birth/img/b3.jpg','คุณพ่อคุณแม่อุ้มลูกน้อยที่เกิดตามฤกษ์'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b1.jpg','คุณพ่อคุณแม่กับลูกน้อยหลังผ่าคลอด'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b4.jpg','ครอบครัวกับลูกน้อยที่เกิดตามฤกษ์'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b5.jpg','คุณพ่อคุณแม่กับลูกน้อยในห้องคลอด'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b2.jpg','ครอบครัวพร้อมพี่คนโตกับน้องแรกเกิด'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b6.jpg','คุณแม่กับลูกน้อยแรกเกิด'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b7.jpg','ลูกน้อยแรกเกิดจากครอบครัวที่ใช้บริการ'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b8.jpg','ลูกน้อยแรกเกิดจากครอบครัวที่ใช้บริการ'],
    ['https://kangpla2530.github.io/theluckyname-birth/img/b9.jpg','ลูกน้อยแรกเกิดจากครอบครัวที่ใช้บริการ']
  ];
  s.innerHTML = imgs.map(function(p){
    return '<figure><img loading="lazy" src="' + p[0] + '" width="600" height="600" alt="' + p[1] + '"></figure>';
  }).join('');
  var btns = document.querySelectorAll('.strip-nav');
  function upd(){ var max = s.scrollWidth - s.clientWidth - 4; btns[0].disabled = s.scrollLeft <= 4; btns[1].disabled = s.scrollLeft >= max; }
  btns.forEach(function(b){ b.addEventListener('click', function(){ s.scrollBy({left: +b.dataset.dir * s.clientWidth * .9, behavior: 'smooth'}); }); });
  s.addEventListener('scroll', upd, {passive: true}); addEventListener('resize', upd); upd();
})(document.getElementById('strip'));

/* ---------- LINE deep links with prefilled message ---------- */
function lineMsg(text){ return 'https://line.me/R/oaMessage/@theluckyname/?' + encodeURIComponent(text); }
var FORM = '\nวันเกิดพ่อ (วัน/เดือน/ปี เวลา จังหวัด):\nวันเกิดแม่ (วัน/เดือน/ปี เวลา จังหวัด):\nโรงพยาบาล/จังหวัดที่คลอด:\nช่วงวันเวลาที่แพทย์อนุญาต:\nเพศลูก (ถ้าทราบ):';
document.querySelectorAll('[data-pkg]').forEach(function(a){ a.href = lineMsg('สนใจบริการฤกษ์คลอด ' + a.dataset.pkg + ' ค่ะ/ครับ' + FORM); });
document.getElementById('promo-cta').href = lineMsg('ขอจองโปรอภิชาติบุตร (ฤกษ์คลอด 2 ฤกษ์ + ตั้งชื่อมงคล 10 ชื่อ + กรอบรูปดวงฤกษ์ A4)' + FORM);
document.getElementById('c-send').href = lineMsg('อยากให้ อ.ชัญ วางฤกษ์คลอดให้ลูกค่ะ/ครับ' + FORM);

/* ---------- ดวงฤกษ์ตัวอย่าง + ลัคนาสมพงศ์ พ่อ แม่ ลูก (นิรายนะ อายนางศ์ลาหิรี) ---------- */
(function(){
  // ลูก = ฤกษ์ตัวอย่างจากหน้าเว็บ (26 ก.ย. 2569 16.25 น.) · พ่อ/แม่ = ข้อมูลสมมติ แก้ได้ที่นี่ที่เดียว
  var PEOPLE = [
    {who:'ลูก', cap:'ลัคนาฤกษ์ลูก', d:26, m:9,  yBE:2569, hh:16, mi:25, lat:13.75, lon:100.50, lagSign:9},
    {who:'พ่อ', cap:'ลัคนาพ่อ',     d:12, m:4,  yBE:2533, hh:8,  mi:40, lat:13.75, lon:100.50},
    {who:'แม่', cap:'ลัคนาแม่',     d:5,  m:11, yBE:2535, hh:14, mi:10, lat:7.01,  lon:100.47, lagSign:7}
  ];
  var CYCLE_MS = 7000;

  var SIGNS = ['เมษ','พฤษภ','เมถุน','กรกฎ','สิงห์','กันย์','ตุลย์','พิจิก','ธนู','มังกร','กุมภ์','มีน'];
  var PL = [['L','ล'],['1','๑'],['2','๒'],['3','๓'],['4','๔'],['5','๕'],['6','๖'],['7','๗'],['8','๘'],['0','๐']];
  var PNAME = {'1':'อาทิตย์','2':'จันทร์','3':'อังคาร','4':'พุธ','5':'พฤหัสบดี','6':'ศุกร์','7':'เสาร์','8':'ราหู','0':'มฤตยู'};
  var LETTERS = {'1':'สระทุกตัว','2':'ก ข ค ฆ ง','3':'จ ฉ ช ซ ฌ ญ','4':'ฎ ฏ ฐ ฑ ฒ ณ','5':'บ ป ผ ฝ พ ฟ ภ ม','6':'ศ ษ ส ห ฬ ฮ','7':'ด ต ถ ท ธ น','8':'ย ร ล ว'};
  var LORD = ['3','6','4','2','1','4','6','3','5','7','7','5'];
  var HOUSES = ['ตนุ','กดุมภะ','สหัชชะ','พันธุ','ปุตตะ','อริ','ปัตนิ','มรณะ','ศุภะ','กัมมะ','ลาภะ','วินาศ'];
  var KEY_HOUSES = [[1,'การเงิน ทรัพย์สิน'],[3,'ครอบครัว บ้าน ความผูกพันกับแม่'],[8,'บุญวาสนา ผู้ใหญ่อุปถัมภ์'],[9,'การเรียน การงาน ชื่อเสียง']];
  var LAG_MEAN = [
    'กล้าหาญ มั่นใจ มีความเป็นผู้นำตั้งแต่เด็ก',
    'ใจเย็น อดทน รักความสวยงาม มีโชคเรื่องทรัพย์',
    'ฉลาด ช่างพูด เรียนรู้ไว ปรับตัวเก่ง',
    'อ่อนโยน รักครอบครัว ผูกพันกับพ่อแม่',
    'มีบารมี มั่นใจในตัวเอง กล้าแสดงออก',
    'ละเอียดรอบคอบ ช่างสังเกต ตั้งใจเรียน',
    'มีเสน่ห์ เข้ากับคนง่าย รักความยุติธรรม',
    'มุ่งมั่น เด็ดเดี่ยว จิตใจเข้มแข็ง',
    'ใจกว้าง ร่าเริง รักการเรียนรู้สิ่งใหม่',
    'ขยัน รับผิดชอบ เป็นผู้ใหญ่เกินวัย สร้างฐานะได้มั่นคง',
    'หัวก้าวหน้า คิดสร้างสรรค์ มีเพื่อนมาก',
    'จิตใจดี มีเมตตา มีจินตนาการสูง'
  ];
  // ลัคนาสมพงศ์แบบย่อ: นับราศีจากลัคนาหนึ่งไปอีกลัคนา (1..12)
  function relation(a, b){
    var n = ((b - a + 12) % 12) + 1;
    if (n === 1) return ['good','ลัคนาราศีเดียวกัน','นิสัยคล้ายกัน เข้าใจกันง่าย'];
    if (n === 5 || n === 9) return ['good','ตรีโกณ ธาตุเดียวกัน','สมพงศ์ดีมาก ส่งเสริมกัน'];
    if (n === 3 || n === 11) return ['good','ธาตุเกื้อกูล','สมพงศ์ดี ช่วยเหลือกัน'];
    if (n === 7) return ['mid','อยู่ตรงข้ามกัน','เติมเต็มกัน แต่มุมมองอาจต่างกัน'];
    if (n === 4 || n === 10) return ['mid','ตั้งฉากกัน','ต้องใช้ความเข้าใจ เสริมด้วยฤกษ์และชื่อ'];
    return ['care','ไม่ได้สัมพันธ์โดยตรง','ควรเลือกฤกษ์ที่ดาวอื่นช่วยเสริม'];
  }
  var EXALT = {'1':0,'2':1,'3':9,'4':5,'5':3,'6':11,'7':6,'8':7};
  var OWN = {'1':[4],'2':[3],'3':[0,7],'4':[2,5],'5':[8,11],'6':[1,6],'7':[9,10],'8':[10]};
  var $ = function(id){ return document.getElementById(id); };

  function compute(y, mo, d, hh, mi, lat, lon){
    var A = window.Astronomy;
    var t = A.MakeTime(new Date(Date.UTC(y, mo - 1, d, hh - 7, mi)));
    var T = t.tt / 36525, ayan = 23.85709 + 1.396971 * T + 0.0003086 * T * T;
    var sid = function(x){ x = (x - ayan) % 360; return x < 0 ? x + 360 : x; };
    var o = {};
    [['1','Sun'],['2','Moon'],['3','Mars'],['4','Mercury'],['5','Jupiter'],['6','Venus'],['7','Saturn'],['0','Uranus']].forEach(function(b){
      o[b[0]] = sid(b[1] === 'Moon' ? A.EclipticGeoMoon(t).lon : A.Ecliptic(A.GeoVector(A.Body[b[1]], t, true)).elon);
    });
    o['8'] = sid(125.04452 - 1934.136261 * T + 0.0020708 * T * T);
    var ramc = (A.SiderealTime(t) * 15 + lon) * Math.PI / 180, eps = (23.4392911 - 0.0130042 * T) * Math.PI / 180, phi = lat * Math.PI / 180;
    var asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * 180 / Math.PI;
    o['L'] = sid(asc < 0 ? asc + 360 : asc);
    return o;
  }

  var NS = 'http://www.w3.org/2000/svg', C = 220, svg = $('chart');
  function pt(r, deg){ var a = (deg - 90) * Math.PI / 180; return [C + r*Math.cos(a), C + r*Math.sin(a)]; }
  function arc(r1, r2, a1, a2){ var p1=pt(r2,a1), p2=pt(r2,a2), p3=pt(r1,a2), p4=pt(r1,a1); return 'M'+p1+' A'+r2+' '+r2+' 0 0 1 '+p2+' L'+p3+' A'+r1+' '+r1+' 0 0 0 '+p4+' Z'; }
  function el(tag, attrs, parent){ var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  var segs = [];
  SIGNS.forEach(function(s, i){
    var a = -i * 30;
    segs.push(el('path', {d: arc(94, 214, a - 15, a + 15), 'class':'sg'}, svg));
    var q = pt(198, a); el('text', {x:q[0], y:q[1] + 4, 'text-anchor':'middle', 'class':'sname'}, svg).textContent = s;
  });
  var houseRing = el('g', {'class':'houses'}, svg), houseLabels = [];
  HOUSES.forEach(function(h, i){
    var a = -i * 30, key = KEY_HOUSES.some(function(k){ return k[0] === i; });
    el('path', {d: arc(62, 92, a - 15, a + 15), 'class': 'hs' + (key ? ' key' : '')}, houseRing);
    var q = pt(77, a), g = el('g', {transform:'translate(' + q[0] + ' ' + q[1] + ')'}, houseRing);
    var t = el('text', {x:0, y:3.5, 'text-anchor':'middle', 'class': 'hname' + (key ? ' key' : '')}, g); t.textContent = h;
    houseLabels.push(t);
  });
  el('circle', {cx:C, cy:C, r:60, 'class':'hub'}, svg);
  var cap = el('text', {x:C, y:C - 8, 'text-anchor':'middle', 'class':'hub-cap'}, svg);
  var main = el('text', {x:C, y:C + 15, 'text-anchor':'middle', 'class':'hub-main'}, svg);

  var glyph = {}, pos = {}, KEYS = PL.map(function(p){ return p[0]; });
  PL.forEach(function(p){
    glyph[p[0]] = el('text', {'text-anchor':'middle', 'class': p[0] === 'L' ? 'pl lagt' : 'pl', opacity:0, x:C, y:C}, svg);
    glyph[p[0]].textContent = p[1];
    pos[p[0]] = {r:0, a:0, o:0};
  });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false, pending = null, raf = 0, ringRot = 0;
  function targets(o){
    var by = {}, tg = {};
    PL.forEach(function(p){ var s = Math.floor(o[p[0]] / 30); (by[s] = by[s] || []).push(p[0]); });
    Object.keys(by).forEach(function(s){
      var list = by[s], n = Math.ceil(list.length / 2), c = pt(150, -s * 30);
      list.forEach(function(key, i){
        var row = Math.floor(i / 2), inRow = Math.min(2, list.length - row * 2);
        var x = c[0] + (inRow === 2 ? (i % 2 ? 13 : -13) : 0), y = c[1] + 7 + (row - (n - 1) / 2) * 24;
        tg[key] = {r: Math.hypot(x - C, y - C), a: Math.atan2(y - C, x - C) * 180 / Math.PI + 90, o: 1};
      });
    });
    return tg;
  }
  function place(k, p){ var q = pt(p.r, p.a); glyph[k].setAttribute('x', q[0].toFixed(1)); glyph[k].setAttribute('y', q[1].toFixed(1)); glyph[k].setAttribute('opacity', Math.max(0, p.o).toFixed(2)); }
  function animate(tg){
    cancelAnimationFrame(raf);
    var from = {}, to = {};
    KEYS.forEach(function(k){
      var f = pos[k], t = tg[k];
      if (f.o < .01 && f.r === 0) f = {r: 0, a: t.a, o: 0};
      from[k] = f;
      to[k] = {r: t.r, a: f.a + (((t.a - f.a) % 360 + 540) % 360 - 180), o: t.o};
    });
    var dur = reduce ? 0 : 1100, t0 = performance.now();
    function frame(now){
      var busy = false;
      KEYS.forEach(function(k, i){
        var u = dur ? Math.min(1, Math.max(0, (now - t0 - i * 45) / dur)) : 1;
        if (u < 1) busy = true;
        var e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        var f = from[k], t = to[k];
        pos[k] = {r: f.r + (t.r - f.r) * e, a: f.a + (t.a - f.a) * e, o: f.o + (t.o - f.o) * e};
        place(k, pos[k]);
      });
      if (busy) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }
  function turnHouses(lag){
    var target = -lag * 30, delta = ((target - ringRot) % 360 + 540) % 360 - 180;
    ringRot += delta;
    houseRing.style.transform = 'rotate(' + ringRot + 'deg)';
    houseLabels.forEach(function(t){ t.style.transform = 'rotate(' + (-ringRot) + 'deg)'; });
  }
  function setHub(c, m){
    if (cap.textContent === c && main.textContent === m) return;
    cap.style.opacity = main.style.opacity = 0;
    setTimeout(function(){ cap.textContent = c; main.textContent = m; cap.style.opacity = main.style.opacity = 1; }, 180);
  }
  function relRow(label, r){
    return '<dt>' + label + '</dt><dd><span class="rel ' + r[0] + '">' + r[1] + '</span>' + r[2] + '</dd>';
  }

  var charts = [], lags = [], current = -1, timer = 0, userPicked = false;
  function show(i){
    if (i === current) return;
    current = i;
    var p = PEOPLE[i], o = charts[i], lag = lags[i];
    segs.forEach(function(g, j){ g.setAttribute('class', j === lag ? 'sg lag' : 'sg'); });
    var tg = targets(o);
    if (seen) { animate(tg); turnHouses(lag); } else pending = {tg: tg, lag: lag};
    setHub(p.cap, 'ราศี' + SIGNS[lag]);

    var strong = {};
    ['1','2','3','4','5','6','7','8'].forEach(function(k){
      var sg = Math.floor(o[k] / 30);
      if (EXALT[k] === sg) strong[k] = 'อุจจ์';
      else if (OWN[k].indexOf(sg) >= 0) strong[k] = 'เกษตร';
    });
    KEYS.forEach(function(k){ glyph[k].setAttribute('class', k === 'L' ? 'pl lagt' : (strong[k] ? 'pl strong' : 'pl')); });

    var html = '<dl class="readout"><dt>ลัคนา</dt><dd>ราศี' + SIGNS[lag] + '<span class="lag-mean">' + LAG_MEAN[lag] + '</span></dd></dl>';

    if (i === 0) {
      html += '<h4 class="houses-h">ลัคนาสมพงศ์กับพ่อแม่</h4><dl class="readout">'
        + relRow('กับพ่อ', relation(lags[1], lag)) + relRow('กับแม่', relation(lags[2], lag)) + '</dl>';
      var picks = [], why = {};
      var addPick = function(k, reason){ if (!why[k]) { why[k] = []; picks.push(k); } if (why[k].indexOf(reason) < 0) why[k].push(reason); }
      html += '<h4 class="houses-h">ภพเรือนเด่นของลูก</h4><dl class="readout">';
      KEY_HOUSES.forEach(function(kh){
        var sign = (lag + kh[0]) % 12, lord = LORD[sign];
        var inHouse = ['1','2','3','4','5','6','7','8','0'].filter(function(k){ return Math.floor(o[k] / 30) === sign; }).map(function(k){ return PNAME[k]; });
        addPick(lord, 'เจ้าเรือน' + HOUSES[kh[0]]);
        html += '<dt>' + HOUSES[kh[0]] + '</dt><dd>ราศี' + SIGNS[sign] + ' · เจ้าเรือน' + PNAME[lord]
          + (inHouse.length ? ' · มี' + inHouse.join(' ') + 'สถิต' : '') + ' <em>(' + kh[1] + ')</em></dd>';
      });
      html += '</dl>';
      var sk = Object.keys(strong);
      html += '<h4 class="houses-h">ดาวที่ได้ตำแหน่งเด่น</h4>';
      if (sk.length) {
        html += '<dl class="readout">';
        sk.forEach(function(k){
          addPick(k, 'ดาว' + strong[k]);
          html += '<dt>' + PNAME[k] + '</dt><dd>' + strong[k] + ' ราศี' + SIGNS[Math.floor(o[k] / 30)]
            + ' <em>(' + (strong[k] === 'อุจจ์' ? 'ดาวมีกำลังสูงสุด' : 'ดาวอยู่บ้านตัวเอง มีกำลังมาก') + ')</em></dd>';
        });
        html += '</dl>';
      } else {
        html += '<p class="none-strong">ฤกษ์นี้ไม่มีดาวเกษตรหรืออุจจ์ จึงพิจารณาจากดาวเจ้าเรือนภพดีเป็นหลัก</p>';
      }
      html += '<div class="picks"><p>อักษรมงคลสำหรับตั้งชื่อลูกตามดวงฤกษ์ (ต่อยอดในโปรอภิชาติบุตร)</p>'
        + picks.map(function(k){ return '<span><b>' + LETTERS[k] + '</b><small>' + PNAME[k] + ' · ' + why[k].join(', ') + '</small></span>'; }).join('') + '</div>';
    } else {
      html += '<h4 class="houses-h">เทียบกับลัคนาฤกษ์ลูก (ราศี' + SIGNS[lags[0]] + ')</h4><dl class="readout">'
        + relRow('สมพงศ์', relation(lag, lags[0])) + '</dl>'
        + '<p class="none-strong">อ.ชัญ จะเลือกฤกษ์ที่ลัคนาและดาวสำคัญของลูกส่งเสริมดวง' + p.who + ' ภายในช่วงเวลาที่แพทย์อนุญาต</p>';
    }
    $('chart-out').innerHTML = html;
    document.querySelectorAll('.people button').forEach(function(b){ b.setAttribute('aria-pressed', String(+b.dataset.i === i)); });
  }
  function schedule(){
    clearTimeout(timer);
    if (reduce || userPicked) return;
    timer = setTimeout(function(){ show((current + 1) % PEOPLE.length); schedule(); }, CYCLE_MS);
  }
  document.querySelectorAll('.people button').forEach(function(b){
    b.addEventListener('click', function(){
      userPicked = true; clearTimeout(timer);
      show(+b.dataset.i);
      track('chart_person_select', {person: PEOPLE[+b.dataset.i].who});
    });
  });
  new IntersectionObserver(function(es){
    if (es[0].isIntersecting && !seen) { seen = true; if (pending) { animate(pending.tg); turnHouses(pending.lag); } schedule(); }
  }, {threshold: .3}).observe(svg);

  function init(){
    charts = PEOPLE.map(function(p){ var o = compute(p.yBE - 543, p.m, p.d, p.hh, p.mi, p.lat, p.lon); if (p.lagSign != null) o.L = p.lagSign * 30 + 15; return o; });   // lagSign: ใช้ลัคนาตามที่ อ.ชัญ คำนวณ (ฤกษ์ตัวอย่าง = ราศีมังกร)
    lags = charts.map(function(o){ return Math.floor(o.L / 30); });
    show(0);
  }
  if (window.Astronomy) init(); else $('astro-lib').addEventListener('load', init);
})();
