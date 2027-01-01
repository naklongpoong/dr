// ตั้งค่ากลางของทั้งเว็บ (ไฟล์นี้ไฟล์เดียวคุมเมนูและการเชื่อม Firebase ของทุกหน้า)
window.SITE = {
  articles: true,   // false = ซ่อนหน้าบทความจากเมนูและหน้าปก
  news: true,       // false = ซ่อนหน้าข่าวจากเมนูและหน้าปก
  earnings: true,   // false = ซ่อนหน้าพรีวิวงบ/งบหุ้นรายตัวจากเมนูและหน้าปก
  basics: true,     // แท็บ ความรู้พื้นฐาน false = ซ่อนทั้งเมนูและการ์ด
  basicsLive: true, // false = สมาชิกเห็นหน้า Coming Soon (ดูตัวจริงที่ basics.html?preview=1) true = เปิดคลังคำศัพท์จริง
  invest: true,    // แท็บ แนวทางการลงทุน (เกมตอบคำถามดูสไตล์นักลงทุน) false = ซ่อนทั้งเมนูและการ์ด
  course: false,   // แท็บ นักลงพุงลุยวอลล์สตรีท (คอร์สหุ้นเมกา 100 บท) (บทอยู่ที่ course.html ตัวแปร CH ใส่บทแล้วตั้ง live: true) false = ซ่อนเมนูและสมาชิกยังอ่านไม่ได้ ดูร่างที่ course.html?preview=1 ตรวจแล้วค่อยตั้ง true
  calc: true,      // แท็บ คำนวณดอกเบี้ยทบต้น (เงินต้น/เงินออม/ผลตอบแทน/ปันผล Re-invest หรือไม่ Re-invest) false = ซ่อนทั้งเมนูและการ์ด
  value: true,     // หน้าคำนวณมูลค่าหุ้นที่เหมาะสม (valuation.html): DCF, Reverse DCF, P/E, EV/EBITDA, DDM
  rr: true,        // แท็บ คำนวณความคุ้มเสี่ยง Risk:Reward (เครื่องมือสายเทรด ใส่ราคาซื้อ/ตัดขาดทุน/เป้าหมาย) false = ซ่อนทั้งเมนูและการ์ด
  drprem: true,    // แท็บ คำนวณ Premium DR (ใส่ราคา DR/อัตราส่วน/ราคาหุ้นต้นทาง/อัตราแลกเปลี่ยน ดูว่า DR แพงหรือถูกกว่ากี่ %) false = ซ่อนทั้งเมนูและการ์ด
  ipo: true,        // แท็บ หุ้น IPO ใหม่ (หุ้นสหรัฐที่เข้าตลาดใน 1-5 ปี ลิงก์ไปทำการบ้านต่อในหน้า dashboard) false = ซ่อนทั้งเมนูและการ์ด
  ipoLive: false,   // false = สมาชิกเห็นหน้า Coming Soon (ดูตัวจริงที่ ipo.html?preview=1) true = เปิดรายชื่อจริง
  etf: true,        // แท็บ ETF (รายชื่อ ETF ใหญ่ของสหรัฐ ค้นหา/กรอง/เรียงได้) false = ซ่อนทั้งเมนูและการ์ด
  events: true,     // หน้างานประชุมนักลงทุน false = ซ่อนจากเมนู
  jensen: true,     // หน้ามหากาพย์ Jensen Huang & NVIDIA false = ซ่อนจากเมนู
  health: true,     // หน้า Mind Map สุขภาพ false = ซ่อนจากเมนู
  cyber: true,      // แท็บ Mind Map ไซเบอร์ซีเคียวริตี้ false = ซ่อนจากเมนู
  map: true,        // แท็บ Mind Map การลงทุน (แผนที่ห่วงโซ่หุ้น AI + หุ้น Cyclical 8 กลุ่ม) false = ซ่อนจากเมนู
  fundflow: true,   // หน้า เงินไหลไปไหน (Fund flow) false = ซ่อนจากเมนูและหน้าปก
  stars: true,      // หน้า 7 นางฟ้า ทำเงินยังไง false = ซ่อนจากเมนูและหน้าปก
  f13: true,        // หน้า 13F นักลงทุนดัง & บริษัท false = ซ่อนจากเมนูและหน้าปก
  board: true,      // กระดานสมาชิก (board.html) false = ซ่อนจากเมนูและหน้าปก ต้องวางกฎ board ใน Firebase ก่อนถึงจะใช้ได้
  legends: true,    // หน้าเส้นทางเซียน false = ซ่อนจากเมนูและหน้าปก
  econ: true,        // แท็บ ตัวเลขเศรษฐกิจ (CPI งบจ้างงาน GDP ฯลฯ คืออะไร กระทบตลาดอย่างไร) false = ซ่อนทั้งเมนู
  econLive: true,   // false = สมาชิกเห็นหน้า Coming Soon (ดูตัวจริงที่ econ.html?preview=1) true = เปิดเนื้อหาจริง
  newHours: 48,     // โพสต์ที่ใหม่กว่านี้ (ชั่วโมง) จะมีป้าย NEW
  listHours: 24,    // หน้าข่าวโหลดเฉพาะโพสต์ย้อนหลังกี่ชั่วโมง (เก่ากว่านั้นกดปุ่ม "โหลดเพิ่ม")
  cacheMinutes: 3,  // จำข่าว/บทความในเครื่องผู้อ่านกี่นาทีก่อนอ่านใหม่ (0 = ไม่จำ) ช่วยประหยัดโควตาอ่าน
  countViews: true, // false = ปิดนับยอดดู (ประหยัดโควตาเขียน) ตัวเลขยอดดูจะถูกซ่อนจากหน้าเว็บ
  // วางค่า config จาก Firebase: Project settings > Your apps > Web
  // ค่านี้ไม่ใช่ความลับ ความปลอดภัยอยู่ที่ Firestore rules (ไฟล์ firestore.rules)
firebase: {
  apiKey: "AIzaSyCRRddMfBVQbAjOic_8359TUugAv-WSAE8",
  authDomain: "naklongpoong-e73b3.firebaseapp.com",
  projectId: "naklongpoong-e73b3",
  appId: "1:732228457449:web:bbd66c3544cd4f95b8f178"
}
};

// หุ้นที่ถือเป็นบริษัทเดียวกัน (คนละ class หรือคนละชื่อย่อ) หน้า dashboard ฟีด และค้นหาจะนับรวมกัน เพิ่มกลุ่มใหม่ได้ เช่น ["BRK-A", "BRK-B"]
window.TK_ALIAS = [["GOOGL", "GOOG"]];
window.tkAlias = function (t) {
  t = String(t || "").toUpperCase();
  for (var i = 0; i < TK_ALIAS.length; i++) if (TK_ALIAS[i].indexOf(t) >= 0) return TK_ALIAS[i].slice();
  return [t];
};

// หุ้นที่รายการ DR ใช้ชื่อบริษัทแทนชื่อย่อ: ชื่อย่อ -> คำในชื่อ DR (ตัวพิมพ์เล็กใหญ่ไม่สำคัญ) กดชื่อหุ้นแล้วจะไปเจอ DR นั้น เพิ่มได้ เช่น XYZ: ["ชื่อใน DR"]
window.TK_DR = { MU: ["micron"], SPCX: ["spacex"] };
window.tkDrHit = function (T, tk, name) {   // แถว DR (ชื่อย่อ tk / ชื่อบริษัท name) ตรงกับหุ้น T ไหม
  T = String(T || "").toUpperCase(); tk = String(tk || "").toLowerCase(); name = String(name || "").toLowerCase();
  if (tk === T.toLowerCase()) return true;
  return (TK_DR[T] || []).some(function (w) { return tk === w || name.indexOf(w) >= 0; });
};

// ตารางประชุม FOMC ปี 2026–2027 (ตรวจกับ federalreserve.gov/monetarypolicy/fomccalendars.htm และประกาศปรับตารางปี 2027 วันที่ 12 พ.ย. 2026: รอบ 26–27 ต.ค. 2027 เป็นการประชุมเรื่องกลยุทธ์ ไม่มีประกาศดอกเบี้ย จึงไม่ใส่) at = เวลาประกาศผลดอกเบี้ย (วันที่สองของการประชุม 14:00 น. เวลานิวยอร์ก) เก็บเป็น UTC: ช่วงเวลาออมแสง (ถึง 1 พ.ย.) = 18:00Z, หลังจากนั้น = 19:00Z
// ปีถัดไปเพิ่มรายการต่อท้ายได้เลย หน้าแรกจะเลือกครั้งถัดไปให้เอง
window.FOMC = [
  { d: "27–28 ม.ค.", at: "2026-01-28T19:00:00Z" }, { d: "17–18 มี.ค.", at: "2026-03-18T18:00:00Z" },
  { d: "28–29 เม.ย.", at: "2026-04-29T18:00:00Z" }, { d: "16–17 มิ.ย.", at: "2026-06-17T18:00:00Z" },
  { d: "28–29 ก.ค.", at: "2026-07-29T18:00:00Z" }, { d: "15–16 ก.ย.", at: "2026-09-16T18:00:00Z" },
  { d: "27–28 ต.ค.", at: "2026-10-28T18:00:00Z" }, { d: "8–9 ธ.ค.", at: "2026-12-09T19:00:00Z" },
  { d: "26–27 ม.ค.", at: "2027-01-27T19:00:00Z" }, { d: "16–17 มี.ค.", at: "2027-03-17T18:00:00Z" },
  { d: "27–28 เม.ย.", at: "2027-04-28T18:00:00Z" }, { d: "8–9 มิ.ย.", at: "2027-06-09T18:00:00Z" },
  { d: "27–28 ก.ค.", at: "2027-07-28T18:00:00Z" }, { d: "14–15 ก.ย.", at: "2027-09-15T18:00:00Z" },
  { d: "16–17 พ.ย.", at: "2027-11-17T19:00:00Z" }
];

// ผลประชุม FOMC ครั้งล่าสุด (อัปเดตเอง) โชว์ใต้นับถอยหลัง ซ่อนเองเมื่อถึงเวลาประกาศครั้งถัดไป ตรวจกับถ้อยแถลงเปิดงานแถลงข่าวของประธาน Fed 9 ธ.ค. 2026
window.FOMC_LAST = { text: "รอบ 8–9 ธ.ค.: Fed ขึ้นดอกเบี้ย 0.25% เป็น 4.00–4.25% มติเอกฉันท์", hideAfter: "2027-01-27T19:00:00Z" };

// โอกาสที่ Fed จะลด/คงที่/ขึ้นดอกเบี้ย จาก CME FedWatch (ไม่ใช่เรียลไทม์ ต้องอัปเดตเอง) meeting = วันประกาศผลตามตาราง FOMC ด้านบน asOf = วันที่ของตัวเลข
// หน้าแรกจะโชว์เฉพาะเมื่อ meeting ตรงกับครั้งถัดไป และ asOf ไม่เก่ากว่า maxAgeDays วัน (กันโชว์ตัวเลขเก่า)
window.FOMC_ODDS = { meeting: "2026-10-28", asOf: "2026-10-19", ease: 0.0, hold: 85.1, hike: 14.9, maxAgeDays: 3 };

// เงินเฟ้อสหรัฐ (CPI) ล่าสุด จาก BLS (อัปเดตเอง) ค่าเป็น % release = วันที่ประกาศ (เวลานิวยอร์ก) exp = ค่าที่นักเศรษฐศาสตร์คาด (FactSet)
// expMom = ค่าคาดรายเดือน (ใส่เมื่อมีแหล่งชัดเจน ไม่ใส่ก็ได้) yoy = เทียบปีก่อน prev = yoy เดือนก่อน mom = เทียบเดือนก่อน hideAfter = ซ่อนการ์ดเมื่อถึงเวลาประกาศครั้งถัดไป (BLS: 10 พ.ย. 8:30 น. นิวยอร์ก = 13:30Z)
window.CPI_LATEST = {
  month: "พ.ย. 2026", release: "2026-12-10", nextRelease: "13 ม.ค.", hideAfter: "2027-01-13T13:30:00Z",
  headline: { yoy: 3.7, mom: -0.1, exp: 3.7, expMom: -0.1 },
  core: { yoy: 2.9, mom: 0.2, exp: 2.9, expMom: 0.2 },
  note: "รายเดือนติดลบเพราะพลังงาน −4.6% (น้ำมันเบนซิน −8.6%) ส่วนอาหาร +0.5% ค่าที่อยู่อาศัย +0.4% ยังขึ้นอยู่ ถ้าเทียบปีก่อน พลังงานยังแพงกว่า 13.9%"
};

// เงินเฟ้อผู้ผลิตสหรัฐ (PPI) ล่าสุด จาก BLS (อัปเดตเอง) รูปแบบเดียวกับ CPI_LATEST ด้านบน ค่าคาด พ.ย. 2026: รายปี 5.9% (finwire อ้าง InvestingLive กับ fxbrokertrust ตรงกัน ไม่ระบุผู้สำรวจ) ไม่ใส่ expMom (เจอแหล่งเดียว −0.2%) และไม่ใส่ exp ของ core เพราะค่าคาดในข่าวเป็นนิยามไม่รวมแค่อาหาร-พลังงาน ไม่ใช่ core ของ BLS ไม่ใส่ prev เพราะ BLS ปรับ ก.ค.–ต.ค. และยังไม่เห็นรายปีเดือนก่อนที่ปรับแล้ว
// core ของ PPI ที่ BLS รายงานคือ "ไม่รวมอาหาร พลังงาน และบริการการค้า" (ไม่ใช่ไม่รวมแค่อาหาร-พลังงาน) hideAfter = BLS ประกาศครั้งหน้า 14 ม.ค. 2027 8:30 น. นิวยอร์ก = 13:30Z (ตามตาราง BLS)
window.PPI_LATEST = {
  month: "พ.ย. 2026", release: "2026-12-15", nextRelease: "14 ม.ค.", hideAfter: "2027-01-14T13:30:00Z",
  headline: { yoy: 5.7, mom: -0.1, exp: 5.9 },
  core: { yoy: 4.9, mom: 0.4 },
  note: "ราคารายเดือนลด 0.1% สินค้า −1.4% (พลังงาน −6.8% อาหาร −0.8%) บริการ +0.5% BLS ปรับตัวเลข ก.ค.–ต.ค. ใหม่ ต.ค. เหลือ +0.1% *Core ตามนิยาม BLS ไม่รวมบริการการค้าด้วย",
  srcText: "BLS"
};

// เงินเฟ้อ PCE สหรัฐ (ตัวที่ Fed ใช้) จาก BEA (อัปเดตเอง) รูปแบบเดียวกับ CPI_LATEST ตัวเลขจากหน้า BEA พ.ย. 2026 ประกาศ 23 ธ.ค. 08:30 น. นิวยอร์ก (BEA ให้รายเดือน+เทียบปีก่อน)
// prev = yoy เดือนก่อนตามที่ปรับใหม่ (ต.ค. ปรับ PCE ทั่วไปเป็น 3.9 ตาม investinglive กับ investing.com ส่วน Core ยัง 3.3) exp = ค่าคาด yoy/mom จาก Dow Jones ผ่าน CNBC (ทั่วไป 3.7, Core 3.3, Core รายเดือน 0.2)
// hideAfter = BEA ประกาศ PCE ธ.ค. ครั้งหน้า 28 ม.ค. 2027 8:30 น. นิวยอร์ก = 13:30Z (ตามหน้า bea.gov)
window.PCE_LATEST = {
  month: "พ.ย. 2026", release: "2026-12-23", nextRelease: "28 ม.ค.", hideAfter: "2027-01-28T13:30:00Z",
  headline: { yoy: 3.8, mom: 0.1, exp: 3.7, prev: 3.9 },
  core: { yoy: 3.4, mom: 0.2, exp: 3.3, expMom: 0.2, prev: 3.3 },
  note: "PCE คือมาตรวัดเงินเฟ้อที่ Fed ใช้ติดตามเป้า 2% เดือนนี้ Core ขึ้นมาอยู่ 3.4% สูงสุดตั้งแต่ปี 2023 รายได้ส่วนบุคคลเพิ่ม 0.3% การใช้จ่ายจริงเพิ่ม 0.3% อัตราออมอยู่ที่ 4.2%",
  srcText: "BEA"
};

// สร้างเมนูบนหัวหน้า ใช้กับทุกหน้าที่มี <nav id="nav">
window.buildNav = function (current) {
  var el = document.getElementById("nav");
  if (!el) return;
  var items = [["index", "index.html", "หน้าแรก"], ["dr", "dr.html", "รวม DR"]];
  if (SITE.articles) items.push(["articles", "articles.html", "บทความ"]);
  if (SITE.news) items.push(["news", "news.html", "ข่าว"], ["scan", "news.html?view=scan", "หุ้นสแกน"]);
  if (SITE.earnings) items.push(["earnings", "earnings.html", "งบ"]);
  items.push(["feed", "feed.html", "ฟีดของฉัน"]);
  if (SITE.board) items.push(["board", "board.html", "กระดาน"]);
  var extra = [];   // เมนูรอง อยู่ในแผงของปุ่ม "เพิ่มเติม" [id, href, ชื่อ, กลุ่ม] ให้แถบเมนูสั้นและไม่รก
  if (SITE.basics) extra.push(["basics", "basics.html", "ความรู้พื้นฐาน", "เรียนรู้"]);
  if (SITE.map) extra.push(["map", "map.html", "Mind Map การลงทุน", "เรียนรู้"]);
  if (SITE.events) extra.push(["events", "events.html", "งานประชุมนักลงทุน", "เรียนรู้"]);
  if (SITE.jensen) extra.push(["jensen", "jensen.html", "มหากาพย์ NVIDIA", "เรียนรู้"]);
  if (SITE.health) extra.push(["health", "health.html", "Mind Map สุขภาพ", "เรียนรู้"]);
  if (SITE.cyber) extra.push(["cyber", "cyber.html", "Mind Map ไซเบอร์", "เรียนรู้"]);
  if (SITE.fundflow) extra.push(["fundflow", "fundflow.html", "เงินไหลไปไหน (Fund flow)", "เรียนรู้"]);
  if (SITE.stars) extra.push(["stars", "stars.html", "7 นางฟ้า ทำเงินยังไง", "เรียนรู้"]);
  if (SITE.f13) extra.push(["f13", "13f.html", "13F นักลงทุนดัง & บริษัท", "เรียนรู้"]);
  if (SITE.legends) extra.push(["legends", "legends.html", "เส้นทางเซียน", "เรียนรู้"]);
  if (SITE.econ) extra.push(["econ", "econ.html", "ตัวเลขเศรษฐกิจ", "เรียนรู้"]);
  if (SITE.invest) extra.push(["invest", "invest.html", "แนวทางการลงทุน", "เรียนรู้"]);
  if (SITE.course) extra.push(["course", "course.html", "นักลงพุงลุยวอลล์สตรีท", "เรียนรู้"]);
  if (SITE.articles) extra.push(["legend", "articles.html?type=legend", "Legends", "เรียนรู้"]);
  if (SITE.calc) extra.push(["calc", "calc.html", "คำนวณดอกเบี้ยทบต้น", "เครื่องมือคำนวณ"]);
  if (SITE.value) extra.push(["value", "valuation.html", "คำนวณมูลค่าหุ้น", "เครื่องมือคำนวณ"]);
  if (SITE.rr) extra.push(["rr", "rr.html", "คำนวณความคุ้มเสี่ยง", "เครื่องมือคำนวณ"]);
  if (SITE.drprem) extra.push(["drprem", "drprem.html", "คำนวณ Premium DR", "เครื่องมือคำนวณ"]);
  if (SITE.ipo) extra.push(["ipo", "ipo.html", "หุ้น IPO ใหม่", "รายชื่อ"]);
  if (SITE.etf) extra.push(["etf", "etf.html", "ETF", "รายชื่อ"]);
  function link(i) {
    return '<a href="' + i[1] + '"' + (i[0] === current ? ' aria-current="page"' : "") + ">" + i[2] + "</a>";
  }
  var cur = extra.filter(function (i) { return i[0] === current; })[0];   // หน้านี้อยู่ในเมนูรอง: ปุ่มจะโชว์ชื่อหน้านี้และเป็นสีทอง
  el.innerHTML = items.map(link).join("") +
    (extra.length ? '<button type="button" class="nav-more' + (cur ? " on" : "") + '" aria-expanded="false" aria-haspopup="true" aria-controls="navMenu" aria-label="เมนูอื่นๆ">' + (cur ? cur[2] : "เพิ่มเติม") + ' ▾</button>' : "") +
    '<button type="button" class="nav-search" data-search aria-label="ค้นหาทั้งเว็บ" title="ค้นหาทั้งเว็บ (Ctrl+K)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span class="nlp-t">ค้นหา</span></button>';
  var old = document.getElementById("navMenu"); if (old) old.remove();
  if (extra.length) {   // แผงเมนูแยกกลุ่ม วางไว้ใต้ body (ไม่ให้ถูก hero ตัดขอบ)
    var groups = [], by = {};
    extra.forEach(function (i) { if (!by[i[3]]) { by[i[3]] = []; groups.push(i[3]); } by[i[3]].push(i); });
    var menu = document.createElement("div"); menu.id = "navMenu"; menu.hidden = true; menu.setAttribute("role", "menu");
    menu.innerHTML = groups.map(function (g) { return '<div class="nm-g">' + g + "</div>" + by[g].map(link).join(""); }).join("");
    document.body.appendChild(menu);
  }
  if (window.nlpPopupBtn) window.nlpPopupBtn();
};
(function () {   // ปุ่ม "เพิ่มเติม" เปิด/ปิดแผงเมนูรอง (กดที่อื่นหรือกด Esc เพื่อปิด)
  function parts() { return { n: document.getElementById("nav"), m: document.getElementById("navMenu") }; }
  function close() {
    var p = parts(); if (p.m) p.m.hidden = true;
    if (p.n) { p.n.classList.remove("open"); var b = p.n.querySelector(".nav-more"); if (b) b.setAttribute("aria-expanded", "false"); }
  }
  function place() {
    var p = parts(), b = p.n && p.n.querySelector(".nav-more"); if (!b || !p.m || p.m.hidden) return;
    var r = b.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = p.m.offsetWidth;
    p.m.style.top = (window.pageYOffset + r.bottom + 8) + "px";
    p.m.style.left = Math.max(10, Math.min(window.pageXOffset + r.left, window.pageXOffset + vw - w - 10)) + "px";
  }
  document.addEventListener("click", function (e) {
    var p = parts(); if (!p.n || !p.m || !e.target.closest) return;
    var b = e.target.closest(".nav-more");
    if (b) {
      var open = p.m.hidden; p.m.hidden = !open; p.n.classList.toggle("open", open); b.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { place(); var a = p.m.querySelector("a"); if (a && e.detail === 0) a.focus(); }   // เปิดด้วยคีย์บอร์ด: โฟกัสรายการแรก
      return;
    }
    if (!p.m.hidden && !e.target.closest("#navMenu")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { var p = parts(), b = p.n && p.n.querySelector(".nav-more"), was = p.m && !p.m.hidden; close(); if (was && b) b.focus(); }
  });
  window.addEventListener("resize", place); window.addEventListener("scroll", place, { passive: true });
})();

// true ถ้าเวลาที่ให้มา (Firestore timestamp หรือ Date) อยู่ในช่วง newHours ชั่วโมงที่ผ่านมา
window.isNew = function (ts) {
  var d = ts && ts.toDate ? ts.toDate() : (ts instanceof Date ? ts : null);
  return !!d && (Date.now() - d.getTime()) < (SITE.newHours || 48) * 3600000;
};

// ---- จำข้อมูลชั่วคราวในเครื่องผู้อ่าน (เครื่องผู้ดูแลไม่ใช้ เพื่อให้เห็นโพสต์ใหม่ทันที) ----
(function () {
  function ser(o) { return JSON.stringify(o, function (k, v) { var x = this[k]; return x && typeof x === "object" && typeof x.toDate === "function" ? { __ts: x.toDate().getTime() } : v; }); }
  function rev(t) {
    return JSON.parse(t, function (k, v) {
      if (v && typeof v === "object" && v.__ts !== undefined) { var ms = v.__ts; return { toDate: function () { return new Date(ms); }, toMillis: function () { return ms; }, seconds: Math.floor(ms / 1000), nanoseconds: (ms % 1000) * 1e6 }; }
      return v;
    });
  }
  function off() { try { return localStorage.getItem("nlp_admin") === "1"; } catch (e) { return true; } }
  window.cacheGet = function (key, minutes) {
    try {
      if (!minutes || off()) return null;
      var raw = localStorage.getItem("nlp_c_" + key); if (!raw) return null;
      var o = JSON.parse(raw); if (!o || Date.now() - o.t > minutes * 60000) return null;
      return rev(o.d);
    } catch (e) { return null; }
  };
  window.cachePut = function (key, obj) {
    try {
      var d = ser(obj); if (d.length > 1500000) return;
      localStorage.setItem("nlp_c_" + key, JSON.stringify({ t: Date.now(), d: d }));
    } catch (e) {}
  };
})();

// เลขเวอร์ชันของ site.js ที่หน้านี้โหลดจริง (มาจาก ?v= ท้ายสคริปต์) โชว์ท้ายหน้าไว้เช็กว่าเบราว์เซอร์ได้ไฟล์ล่าสุดหรือยัง
window.SITE_VER = (function () { try { var m = /[?&]v=(\d+)/.exec(document.currentScript.src); return m ? m[1] : ""; } catch (e) { return ""; } })();
// ประกาศลิขสิทธิ์ท้ายทุกหน้า (ยกเว้นหลังบ้าน)
document.addEventListener("DOMContentLoaded", function () {
  var w = document.querySelector("main.wrap, .wrap"); if (!w || window.NLP_NO_GATE) return;
  var f = document.createElement("p"); f.className = "site-copy";
  f.textContent = "© " + new Date().getFullYear() + " นักลงพุง (naklongpoong) สงวนลิขสิทธิ์ เนื้อหา ข้อมูล และโค้ดของเว็บนี้ห้ามคัดลอกหรือนำไปเผยแพร่ซ้ำโดยไม่ได้รับอนุญาต";
  f.style.cssText = "margin:32px 0 0;text-align:center;font-size:.78rem;opacity:.55;";
  w.appendChild(f);
  if (window.SITE_VER) {   // เลขเวอร์ชันแยกบรรทัด ตัวเล็กจาง ไว้เช็กว่าเบราว์เซอร์ได้ไฟล์ล่าสุดหรือยัง
    var v = document.createElement("p"); v.className = "site-ver"; v.textContent = "เวอร์ชัน " + SITE_VER;
    v.style.cssText = "margin:4px 0 0;text-align:center;font-size:.66rem;opacity:.35;";
    w.appendChild(v);
  }
});

// ---- ปุ่ม "คัดลอกข้อความ" ในการ์ดโพสต์ทุกหน้า: ก๊อปเฉพาะข้อความเต็มของโพสต์ (ไม่ต้องกด "อ่านต่อ") ไว้ให้ตัวช่วยอ่านเสียงใช้ ----
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-copytext]"); if (!b) return;
  var card = b.closest(".ecard, .npost, .ev, #reader");
  var el = card && card.querySelector(".etext, .ntext, .ptext, .rbody");
  var txt = el ? el.textContent.trim() : "";
  if (!txt) return;
  function done(ok) {
    var old = b.getAttribute("data-label") || b.textContent; b.setAttribute("data-label", old);
    b.textContent = ok ? "คัดลอกแล้ว" : "คัดลอกไม่สำเร็จ";
    clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = old; }, 1600);
  }
  function fallback() {
    var t = document.createElement("textarea"); t.value = txt; t.style.cssText = "position:fixed;opacity:0;";
    document.body.appendChild(t); t.select(); var ok = false;
    try { ok = document.execCommand("copy"); } catch (x) {} t.remove(); done(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { done(true); }, fallback);
  else fallback();
});

// ---- เมนูเลือกเมื่อกดชื่อหุ้น (DR / กราฟ Finviz / บทความ / ข่าว / งบ) ใช้ร่วมกันทุกหน้า ----
// ปุ่มชื่อหุ้นใส่ data-tkmenu="NVDA" (ใส่ data-dr="0" ถ้ารู้ว่าไม่มี DR) หน้าที่อยากให้ตัวเลือกของหน้าตัวเองกรองในหน้าเดิม ตั้ง window.SITE_MENU = { here: "news"|"articles"|"earnings", onHere: function (ticker) {} }
(function () {
  var pop = null, trig = null, y = 0;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ensure() {
    if (pop) return pop;
    var s = document.createElement("style");
    s.textContent = ".nlp-pop{position:fixed;z-index:60;min-width:230px;max-width:calc(100vw - 16px);background:var(--surface,#fff);border:1px solid var(--line,#d5dbea);border-radius:12px;box-shadow:0 10px 30px rgba(15,30,70,.22);padding:6px}.nlp-pop a{display:flex;flex-direction:column;padding:8px 12px;border-radius:8px;color:var(--ink,#14213d);text-decoration:none}.nlp-pop a:hover,.nlp-pop a:focus-visible{background:var(--accent-soft,#e8efff);outline:none}.nlp-pop a b{font-size:.95rem;font-weight:600}.nlp-pop a small{color:var(--muted,#6b7794);font-size:.8rem}.nlp-pop[hidden]{display:none}";
    document.head.appendChild(s);
    pop = document.createElement("div"); pop.id = "nlpPop"; pop.className = "nlp-pop"; pop.setAttribute("role", "menu"); pop.hidden = true;
    document.body.appendChild(pop); return pop;
  }
  function close(restore) {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (trig) { trig.setAttribute("aria-expanded", "false"); if (restore) trig.focus(); }
    trig = null;
  }
  function open(b) {
    close(false);
    var p = ensure(), tk = b.getAttribute("data-tkmenu"), q = encodeURIComponent(tk), cfg = window.SITE_MENU || {}, it = [];
    function item(href, title, sub, extra) { return '<a role="menuitem" href="' + href + '"' + (extra || "") + "><b>" + title + "</b><small>" + sub + "</small></a>"; }
    function here(k) { return cfg.here === k ? ' data-here="' + esc(tk) + '"' : ""; }
    if (cfg.current !== tk) it.push(item("stock.html?t=" + q, "เปิด dashboard ของ " + esc(tk) + " ↗", "กราฟ Finviz + ข่าว งบ บทความ ในหน้าเดียว", ' target="_blank" rel="noopener"'));
    if (b.getAttribute("data-dr") !== "0") it.push(item("dr.html?q=" + q, "ดู DR ของ " + esc(tk), "รวม DR ในตลาดหุ้นไทย"));
    it.push(item("https://finviz.com/quote.ashx?t=" + q, "ดูกราฟ " + esc(tk) + " บน Finviz ↗", "เปิดในแท็บใหม่", ' target="_blank" rel="noopener noreferrer"'));
    if (SITE.articles) it.push(item("articles.html?ticker=" + q, "อ่านบทความเกี่ยวกับ " + esc(tk), "บทความและบทวิเคราะห์", here("articles")));
    if (SITE.news) it.push(item("news.html?ticker=" + q, "ดูข่าวของ " + esc(tk), "ข่าวและหุ้นสแกน", here("news")));
    if (SITE.earnings) it.push(item("earnings.html?ticker=" + q, "ดูงบของ " + esc(tk), "พรีวิวงบและงบหุ้นรายตัว", here("earnings")));
    p.innerHTML = it.join("");
    p.style.visibility = "hidden"; p.hidden = false;
    var r = b.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight, top = r.bottom + 6;
    if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
    p.style.top = top + "px"; p.style.left = Math.max(8, Math.min(r.left, innerWidth - pw - 8)) + "px"; p.style.visibility = "";
    b.setAttribute("aria-expanded", "true"); trig = b; y = window.scrollY;
    p.querySelector("a").focus();
  }
  document.addEventListener("click", function (e) {
    var h = e.target.closest("[data-here]");
    if (h) { e.preventDefault(); close(false); var c = window.SITE_MENU; if (c && c.onHere) c.onHere(h.getAttribute("data-here")); return; }
    var b = e.target.closest("[data-tkmenu]");
    if (b) { if (trig === b) close(true); else open(b); return; }
    if (!e.target.closest("#nlpPop")) close(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close(true);
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && pop && !pop.hidden) {
      var ls = [].slice.call(pop.querySelectorAll("a")), i = ls.indexOf(document.activeElement);
      ls[(i + (e.key === "ArrowDown" ? 1 : -1) + ls.length) % ls.length].focus(); e.preventDefault();
    }
  });
  window.addEventListener("scroll", function () { if (pop && !pop.hidden && Math.abs(window.scrollY - y) > 8) close(false); }, { passive: true });
  window.addEventListener("resize", function () { close(false); });
})();

// ---- ค้นหาทั้งเว็บ: ปุ่มในเมนู (หรือ Ctrl+K) ค้นข่าว งบ บทความ และ DR ล่าสุด + ข้ามไป dashboard ของหุ้นตามชื่อ ----
(function () {
  var box = null, inp, out, data = null, loading = null, last = null, sel = -1, TK = /^[A-Z0-9.\-]{1,12}$/, meta = null, busy = false, PAGE_N = 50;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var css = document.createElement("style");
  css.textContent = "#navMenu{position:absolute;z-index:90;width:min(280px,calc(100vw - 20px));box-sizing:border-box;background:var(--surface,#fff);color:var(--ink,#14213d);border:1px solid var(--line,#d5dbea);border-radius:14px;box-shadow:0 14px 40px rgba(5,10,25,.35);padding:8px}#navMenu[hidden]{display:none}#navMenu .nm-g{font-size:.74rem;font-weight:700;letter-spacing:.04em;color:var(--muted,#5b6982);padding:8px 10px 3px}#navMenu .nm-g:first-child{padding-top:2px}#navMenu a{display:block;padding:8px 10px;border-radius:8px;color:var(--ink,#14213d);text-decoration:none;font-size:.95rem}#navMenu a:hover,#navMenu a:focus-visible{background:var(--accent-soft,#e3ebfa);outline:none}#navMenu a[aria-current=\"page\"]{background:#f5b301;color:#14213d;font-weight:600}" + ".nav-more{font:inherit;font-size:.9rem;color:#c9d5f2;background:transparent;padding:3px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.25);cursor:pointer}.nav-more:hover,.nav.open .nav-more{border-color:#f5b301;color:#fff}.nav-more.on{background:#f5b301;border-color:#f5b301;color:#14213d;font-weight:600}.nav-more:focus-visible{outline:2px solid #f5b301;outline-offset:2px}@media(max-width:480px){.nav-search .nlp-t{display:none}}.nav-search{display:inline-flex;align-items:center;gap:6px;margin-left:auto;font:inherit;font-size:.9rem;color:#c9d5f2;background:transparent;padding:3px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.25);cursor:pointer}.nav-search:hover{border-color:#f5b301;color:#fff}.nav-search:focus-visible{outline:2px solid #f5b301;outline-offset:2px}" +
    "#nlpS{position:fixed;inset:0;z-index:95;background:rgba(5,10,25,.72);display:flex;justify-content:center;align-items:flex-start;padding:8vh 14px 14px}#nlpS[hidden]{display:none}" +
    "#nlpS .sb{width:100%;max-width:640px;max-height:84vh;display:flex;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#14213d);border-radius:16px;border-bottom:4px solid #f5b301;box-shadow:0 20px 60px rgba(0,0,0,.45);overflow:hidden}" +
    "#nlpS input{width:100%;box-sizing:border-box;font:inherit;font-size:1.05rem;padding:16px 18px;border:0;border-bottom:1px solid var(--line,#d5dbea);background:transparent;color:inherit;outline:none}" +
    "#nlpS .res{overflow:auto;padding:6px}#nlpS .g{font-size:.78rem;font-weight:600;color:var(--muted,#6b7794);padding:10px 12px 4px}#nlpS .res a{display:block;text-decoration:none;color:inherit;padding:8px 12px;border-radius:10px}#nlpS .res a:hover,#nlpS .res a.on{background:var(--accent-soft,#e8efff)}#nlpS .res a b{display:block;font-weight:600;font-size:.95rem}#nlpS .res a small{display:block;color:var(--muted,#6b7794);font-size:.82rem;line-height:1.45}" +
    "#nlpS .hint{padding:18px;color:var(--muted,#6b7794);font-size:.9rem}#nlpS .ft{padding:8px 14px;font-size:.76rem;color:var(--muted,#6b7794);border-top:1px solid var(--line,#d5dbea)}";
  css.textContent += "#nlpS .more{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;margin:6px 6px 4px;padding:10px 12px;border-radius:10px;background:var(--bg,#f3f5fb);font-size:.84rem;color:var(--muted,#6b7794)}#nlpS .more button{font:inherit;font-size:.84rem;font-weight:600;cursor:pointer;border:0;border-radius:999px;padding:4px 14px;background:#f5b301;color:#1b1500}#nlpS .more button:disabled{opacity:.6;cursor:default}";
  document.head.appendChild(css);

  function ensure() {
    if (box) return;
    box = document.createElement("div"); box.id = "nlpS"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "ค้นหาทั้งเว็บ");
    box.innerHTML = '<div class="sb"><input type="search" id="nlpSq" autocomplete="off" spellcheck="false" placeholder="ค้นหาชื่อหุ้น ข่าว งบ บทความ หรือ DR" aria-label="ค้นหาทั้งเว็บ"><div class="res" id="nlpSr" aria-live="polite"></div><div class="ft">เริ่มค้นจากข่าว งบ และบทความล่าสุดอย่างละ 50 เรื่อง กดค้นย้อนหลังต่อได้จนครบทุกโพสต์ กับรายการ DR ทั้งหมด · พิมพ์ชื่อหุ้นเพื่อข้ามไปหน้า dashboard · Esc ปิด</div></div>';
    document.body.appendChild(box); inp = box.querySelector("input"); out = box.querySelector("#nlpSr");
    box.addEventListener("mousedown", function (e) { if (e.target === box) close(); });
    inp.addEventListener("input", function () { render(); });
    inp.addEventListener("keydown", function (e) {
      var ls = [].slice.call(out.querySelectorAll("a"));
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!ls.length) return; e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + ls.length) % ls.length; mark(ls); }
      else if (e.key === "Enter") { var a = ls[sel < 0 ? 0 : sel]; if (a) { e.preventDefault(); a.click(); } }
    });
  }
  function mark(ls) { ls.forEach(function (a, i) { a.classList.toggle("on", i === sel); }); if (ls[sel]) ls[sel].scrollIntoView({ block: "nearest" }); }
  function open() {
    ensure(); box.hidden = false; document.documentElement.style.overflow = "hidden"; inp.focus(); inp.select();
    if (!data && !loading) load(); render();
  }
  function close() { if (!box || box.hidden) return; box.hidden = true; document.documentElement.style.overflow = ""; }

  function parseDR(raw) {
    var rows = [], grp = "";
    String(raw || "").split(/\r?\n/).forEach(function (ln) {
      ln = ln.trim(); if (!ln || ln[0] === "#") return;
      if (ln[0] === "@") { grp = (ln.split("|")[1] || "").trim(); return; }
      var p = ln.split("|"); if (p.length < 4) return;
      rows.push({ tk: p[0].trim(), cty: p[1].trim(), name: p[2].trim(), codes: p[3].split(",").map(function (c) { return c.trim(); }).filter(Boolean), grp: grp });
    });
    return rows;
  }
  function load() {
    loading = NLP.ready.then(function (N) {
      var F = N.F, db = N.db;
      function col(name) {
        var c = window.cacheGet && cacheGet("srch_" + name, (window.SITE && SITE.cacheMinutes) || 0);
        if (c) return Promise.resolve(c);
        return F.getDocs(F.query(F.collection(db, name), F.orderBy("createdAt", "desc"), F.limit(50))).then(function (s) {
          var r = s.docs.map(function (d) { var o = d.data(); delete o.body; delete o.thumb; o.id = d.id; return o; });
          if (window.cachePut) cachePut("srch_" + name, r); return r;
        });
      }
      return Promise.all([col("news"), col("earnings"), col("articles"), F.getDoc(F.doc(db, "content", "dr")).then(function (s) { return s.exists() ? parseDR(s.data().raw) : []; })]);
    }).then(function (r) {
      data = { news: r[0], earnings: r[1], articles: r[2], dr: r[3] };
      meta = {}; ["news", "earnings", "articles"].forEach(function (n) { meta[n] = { done: data[n].length < PAGE_N, cur: data[n].length ? Math.min.apply(null, data[n].map(function (x) { return tms(x.createdAt); })) : null }; });
      render();
    })
      .catch(function (e) { loading = null; if (e && e.code === "permission-denied" && window.NLP && NLP.relock) { close(); NLP.relock(); return; } if (out) out.innerHTML = '<div class="hint">โหลดข้อมูลค้นหาไม่สำเร็จ ลองรีเฟรชหน้า</div>'; });
  }
  function tms(x) { return x && x.toDate ? x.toDate().getTime() : (x && x.seconds != null ? x.seconds * 1000 + Math.floor((x.nanoseconds || 0) / 1e6) : 0); }
  function mkHas(raw) {
    var up = raw.toUpperCase(), terms = TK.test(up) ? tkAlias(up).map(function (x) { return x.toLowerCase(); }) : [raw.toLowerCase()];
    return function (arr) { return arr.some(function (x) { x = String(x || "").toLowerCase(); return terms.some(function (t) { return x.indexOf(t) >= 0; }); }); };
  }
  function postHits() {   // จำนวนโพสต์ (ข่าว งบ บทความ) ที่ตรงกับคำค้นตอนนี้ ใช้ดูว่าโหลดย้อนหลังแล้วเจอเพิ่มไหม
    var raw = inp.value.trim(); if (!raw || !data) return 0;
    var has = mkHas(raw);
    return data.articles.filter(function (a) { return has([a.title, a.summary].concat(a.tickers || [])); }).length +
      data.earnings.filter(function (p) { return has([p.text, p.period].concat(p.tickers || [])); }).length +
      data.news.filter(function (p) { return has([p.text, p.period].concat(p.tickers || [])); }).length;
  }
  function olderPage(name) {   // โหลดโพสต์ที่เก่ากว่าที่โหลดไว้อีก 50 เรื่อง (วิธีเดียวกับปุ่มโหลดเพิ่มในหน้าข่าว)
    var m = meta[name]; if (m.done) return Promise.resolve();
    var F = NLP.F, parts = [F.collection(NLP.db, name), F.orderBy("createdAt", "desc")];
    if (m.cur != null) parts.push(F.startAfter(F.Timestamp.fromMillis(m.cur)));
    parts.push(F.limit(PAGE_N));
    return F.getDocs(F.query.apply(F, parts)).then(function (s) {
      var seen = {}; data[name].forEach(function (x) { seen[x.id] = 1; });
      var r = s.docs.map(function (d) { var o = d.data(); delete o.body; delete o.thumb; o.id = d.id; return o; });
      r.forEach(function (x) { if (!seen[x.id]) data[name].push(x); });
      if (r.length) m.cur = Math.min.apply(null, [m.cur == null ? Infinity : m.cur].concat(r.map(function (x) { return tms(x.createdAt); })));
      if (r.length < PAGE_N) m.done = true;
    });
  }
  function allDone() { return meta.news.done && meta.earnings.done && meta.articles.done; }
  function loadOlder() {   // ค้นย้อนหลังต่อ: โหลดหน้าถัดไปของทุกประเภทที่ยังเหลือ วนจนเจอโพสต์เพิ่ม หรือครบ หรือครบ 5 รอบต่อการกดหนึ่งครั้ง
    if (busy || !data || !meta || allDone()) return;
    busy = true; render();
    var rounds = 0;
    function fin() { busy = false; render(); }
    function step() {
      var names = ["news", "earnings", "articles"].filter(function (n) { return !meta[n].done; });
      if (!names.length || rounds >= 5) return fin();
      rounds++;
      var before = postHits();
      Promise.all(names.map(olderPage)).then(function () { if (postHits() > before) fin(); else step(); }, function (e) {
        busy = false;
        if (e && e.code === "permission-denied" && window.NLP && NLP.relock) { close(); NLP.relock(); return; }
        render(); if (out) out.insertAdjacentHTML("beforeend", '<div class="hint">โหลดโพสต์ย้อนหลังไม่สำเร็จ ลองกดอีกครั้ง</div>');
      });
    }
    step();
  }
  function moreHtml() {
    var n = data.news.length + data.earnings.length + data.articles.length;
    if (allDone()) return '<div class="more"><span>ค้นครบทุกโพสต์แล้ว (' + n + ' เรื่อง)</span></div>';
    return '<div class="more"><span>ค้นแล้ว ' + n + ' เรื่อง ยังมีโพสต์เก่ากว่านี้</span><button type="button" data-searchmore' + (busy ? " disabled" : "") + ">" + (busy ? "กำลังค้น…" : "ค้นย้อนหลังต่อ") + "</button></div>";
  }
  function snip(t, q) {
    t = String(t || "").replace(/\s+/g, " ").trim(); var i = t.toLowerCase().indexOf(q);
    if (i < 0) return esc(t.slice(0, 110)) + (t.length > 110 ? "…" : "");
    var s = Math.max(0, i - 35), e = Math.min(t.length, i + q.length + 75);
    return (s ? "…" : "") + esc(t.slice(s, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length, e)) + (e < t.length ? "…" : "");
  }
  function render() {
    var raw = inp.value.trim(), q = raw.toLowerCase(); sel = -1;
    if (!q) { out.innerHTML = '<div class="hint">พิมพ์ชื่อหุ้น เช่น NVDA หรือคำที่อยากหา</div>'; return; }
    var html = "", up = raw.toUpperCase();
    if (TK.test(up)) html += '<div class="g">หุ้น</div><a href="stock.html?t=' + encodeURIComponent(up) + '" target="_blank" rel="noopener"><b>เปิด dashboard ของ ' + esc(up) + ' ↗</b><small>กราฟ Finviz ข่าว งบ บทความ ในหน้าเดียว</small></a>';
    if (!data) { out.innerHTML = html + '<div class="hint">กำลังโหลดข้อมูล…</div>'; return; }
    var terms = TK.test(up) ? tkAlias(up).map(function (x) { return x.toLowerCase(); }) : [q];
    function has(arr) { return arr.some(function (x) { x = String(x || "").toLowerCase(); return terms.some(function (t) { return x.indexOf(t) >= 0; }); }); }
    var dr = data.dr.filter(function (r) { return has([r.tk, r.name, r.grp].concat(r.codes)) || (TK.test(up) && tkDrHit(up, r.tk, r.name)); }).slice(0, 6);
    if (dr.length) html += '<div class="g">DR</div>' + dr.map(function (r) { return '<a href="dr.html?q=' + encodeURIComponent(r.tk) + '"><b>' + esc(r.tk) + " · " + esc(r.name) + "</b><small>" + esc(r.codes.join(", ")) + (r.grp ? " · " + esc(r.grp) : "") + "</small></a>"; }).join("");
    var art = data.articles.filter(function (a) { return has([a.title, a.summary].concat(a.tickers || [])); }).slice(0, 6);
    if (art.length) html += '<div class="g">บทความ</div>' + art.map(function (a) { return '<a href="articles.html?id=' + encodeURIComponent(a.id) + '"><b>' + snip(a.title, q) + "</b><small>" + snip(a.summary, q) + "</small></a>"; }).join("");
    function posts(list, label, page) {
      var m = list.filter(function (p) { return has([p.text, p.period].concat(p.tickers || [])); }).slice(0, 6);
      if (m.length) html += '<div class="g">' + label + "</div>" + m.map(function (p) { var tk = (p.tickers || [])[0]; return '<a href="' + page + (tk ? "?ticker=" + encodeURIComponent(tk) : "") + '"><b>' + esc((p.tickers || []).join(" ") || label) + (p.period ? " · " + esc(p.period) : "") + "</b><small>" + snip(p.text, q) + "</small></a>"; }).join("");
    }
    posts(data.earnings, "งบและพรีวิวงบ", "earnings.html"); posts(data.news, "ข่าว", "news.html");
    if (!html) html = '<div class="hint">ไม่พบ "' + esc(raw) + '" ในโพสต์ที่ค้นแล้ว หรือ DR ลองคำอื่น หรือพิมพ์ชื่อหุ้นเพื่อเปิด dashboard</div>';
    if (meta) html += moreHtml();
    out.innerHTML = html;
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-searchmore]")) { e.preventDefault(); loadOlder(); return; }
    if (e.target.closest("[data-search]")) { e.preventDefault(); open(); return; }
    if (box && !box.hidden && e.target.closest("#nlpS .res a")) setTimeout(close, 0);
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && document.getElementById("nav") && !window.NLP_NO_GATE) { e.preventDefault(); box && !box.hidden ? close() : open(); }
    else if (e.key === "Escape") close();
  });
})();

/* รูปหลายรูปในโพสต์เดียวกัน: วัดสัดส่วนจริงของรูป (เฉลี่ย) แล้วตั้งกรอบเท่ากัน เพื่อให้ตัดขอบน้อยที่สุด */
(function () {
  document.addEventListener("load", function (e) {
    var im = e.target;
    if (!im || im.tagName !== "IMG" || !im.closest) return;
    var box = im.closest(".nimgs.multi, .rimgs.multi");
    if (!box) return;
    var list = box.querySelectorAll("img"), sum = 0, n = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].naturalWidth && list[i].naturalHeight) { sum += list[i].naturalWidth / list[i].naturalHeight; n++; }
    }
    if (!n) return;
    box.style.setProperty("--ar", Math.min(1.8, Math.max(0.75, sum / n)).toFixed(3));
  }, true);
})();

// ---- การ์ดเด้ง: แอดมินแปะข้อความที่หลังบ้าน (แท็บ "การ์ดเด้ง" เก็บที่ content/popup) การ์ดโชว์เฉพาะเหตุการณ์ กด "อ่านต่อ" เพื่ออ่านข้อความเต็ม หรือกด "ปิด" ----
// ปิดแล้วไม่เด้งซ้ำในเครื่องนั้นจนกว่าแอดมินจะบันทึกการ์ดใหม่ (จำใน localStorage) หลังบ้านเรียก window.nlpPopupShow(data, { preview: true }) เพื่อดูตัวอย่างโดยไม่จำว่าปิดแล้ว
(function () {
  var SEEN = "nlp_popup_seen", SEEN_WK = "nlp_popupwk_seen", el = null, prevFocus = null, curVer = null, curKind = "", preview = false, HEAD;
  try { HEAD = new RegExp("^(\\p{Extended_Pictographic}|\\d+\\.\\s)", "u"); } catch (e) { HEAD = /^\d+\.\s/; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function seen(v) { try { return localStorage.getItem(SEEN) === String(v); } catch (e) { return false; } }
  function mark(v) { try { localStorage.setItem(SEEN, String(v)); } catch (e) {} }
  function evHtml(text) {   // หนึ่งบรรทัดหนึ่งเหตุการณ์ รูปแบบ "เวลา — เรื่อง" (ไม่มีขีดคั่นก็แสดงทั้งบรรทัด) บรรทัดที่ขึ้นต้น "# " เป็นหัวข้อเล็ก เช่น "กำหนดการตามเวลาประเทศไทย"
    return String(text || "").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      if (l.charAt(0) === "#") return '<li class="puhd"><span>' + esc(l.replace(/^#+\s*/, "")) + "</span></li>";
      var m = /^(.*?)\s+[—–]\s+(.+)$/.exec(l);
      return m ? "<li><b>" + esc(m[1]) + "</b><span>" + esc(m[2]) + "</span></li>" : "<li><span>" + esc(l) + "</span></li>";
    }).join("");
  }
  function bodyHtml(text) {   // ย่อหน้าคั่นด้วยบรรทัดว่าง บรรทัดเดี่ยวที่ขึ้นต้นด้วยอีโมจิหรือเลขข้อ "1. " เป็นหัวข้อ
    return String(text || "").replace(/\r/g, "").split(/\n{2,}/).map(function (b) {
      b = b.trim(); if (!b) return "";
      return b.indexOf("\n") < 0 && b.length < 90 && HEAD.test(b) ? "<h4>" + esc(b) + "</h4>" : "<p>" + esc(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }
  function build() {
    if (el) return el;
    var s = document.createElement("style");
    s.textContent = "#nlpPu{position:fixed;inset:0;z-index:90;background:rgba(5,10,25,.7);display:flex;align-items:center;justify-content:center;padding:14px}#nlpPu[hidden]{display:none}" +
      "#nlpPu .pu{width:100%;max-width:480px;max-height:88vh;display:flex;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#14213d);border-radius:16px;border-bottom:4px solid #f5b301;box-shadow:0 20px 60px rgba(0,0,0,.45);overflow:hidden;outline:none}" +
      "#nlpPu .puh{background:#0f1e46;color:#fff;padding:14px 18px 12px}#nlpPu .puk{display:inline-block;font-size:.72rem;font-weight:700;color:#14213d;background:#f5b301;border-radius:999px;padding:1px 10px;margin-bottom:6px}#nlpPu h2{margin:0;font-size:1.12rem;line-height:1.35;font-weight:700}" +
      "#nlpPu .pum{overflow:auto;padding:4px 18px 6px;-webkit-overflow-scrolling:touch}#nlpPu .pue{list-style:none;margin:6px 0 4px;padding:0}#nlpPu .pue li{display:flex;flex-direction:column;gap:1px;padding:9px 0;border-top:1px solid var(--line,#dde3ef)}#nlpPu .pue li:first-child{border-top:0}#nlpPu .pue li.puhd{padding:4px 0 6px}#nlpPu .pue li.puhd span{font-size:.82rem;color:var(--muted,#5b6982)}" +
      "#nlpPu .pue b{font-size:.88rem;font-weight:700;color:var(--accent,#1f4fa8)}#nlpPu .pue span{font-size:.95rem;line-height:1.5;overflow-wrap:anywhere}" +
      "#nlpPu .pub{margin-top:6px;padding-top:4px;border-top:2px solid #f5b301}#nlpPu .pub[hidden]{display:none}#nlpPu .pub p{margin:.6em 0;font-size:.92rem;line-height:1.7;overflow-wrap:anywhere}#nlpPu .pub h4{margin:1.1em 0 .2em;font-size:.98rem}" +
      "#nlpPu .pua{display:flex;gap:8px;justify-content:flex-end;padding:10px 18px 14px;border-top:1px solid var(--line,#dde3ef)}#nlpPu .pua button{font:inherit;font-size:.95rem;font-weight:600;cursor:pointer;border-radius:10px;padding:8px 20px;border:1px solid var(--line,#dde3ef);background:transparent;color:inherit}" +
      "#nlpPu .pua .pur{background:#f5b301;border-color:#f5b301;color:#14213d}#nlpPu .pua button:focus-visible{outline:2px solid #f5b301;outline-offset:2px}";
    s.textContent += "#nlpPu .puw{display:flex;flex-direction:column;gap:10px;margin:10px 0 6px}#nlpPu .puw img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid var(--line,#dde3ef)}#nlpPu .pua a.pur{font:inherit;font-size:.95rem;font-weight:600;border-radius:10px;padding:8px 20px;background:#f5b301;color:#14213d;text-decoration:none}#nlpPu .pua a.pur:focus-visible{outline:2px solid #f5b301;outline-offset:2px}";
    document.head.appendChild(s);
    el = document.createElement("div"); el.id = "nlpPu"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "nlpPuT");
    document.body.appendChild(el);
    el.addEventListener("mousedown", function (e) { if (e.target === el) closeIt(); });
    return el;
  }
  function show(d, opt) {
    var b = build(), ev = evHtml(d.events), full = bodyHtml(d.body);
    preview = !!(opt && (opt.preview || opt.reopen)); curVer = d.v == null ? null : d.v; curKind = "";
    b.innerHTML = '<div class="pu" tabindex="-1"><div class="puh"><span class="puk">' + (opt && opt.preview ? "ตัวอย่าง · " : "") + 'ประกาศ</span><h2 id="nlpPuT">' + esc(d.title || "ประกาศ") + "</h2></div>" +
      '<div class="pum">' + (ev ? '<ul class="pue">' + ev + "</ul>" : "") + (full ? '<div class="pub" id="nlpPuB" hidden>' + full + "</div>" : "") + "</div>" +
      '<div class="pua">' + (full ? '<button type="button" class="pur" data-pu="more" aria-expanded="false" aria-controls="nlpPuB">อ่านต่อ</button>' : "") + '<button type="button" class="puc" data-pu="close">ปิด</button></div></div>';
    prevFocus = document.activeElement; b.hidden = false; document.documentElement.style.overflow = "hidden";
    (b.querySelector(".pur") || b.querySelector(".puc")).focus();
  }
  function bkkDay() { return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); }
  function seenWk(v) { try { return localStorage.getItem(SEEN_WK) === v + "|" + bkkDay(); } catch (e) { return false; } }
  function markWk(v) { try { localStorage.setItem(SEEN_WK, v + "|" + bkkDay()); } catch (e) {} }
  function showWk(d, opt) {   // การ์ดงบประจำสัปดาห์: มีรูป เด้งวันละครั้งต่อเครื่อง
    var b = build(), full = bodyHtml(d.body), im = (d.images || []).map(function (u, i) { return '<img src="' + u + '" alt="งบประจำสัปดาห์ รูปที่ ' + (i + 1) + '">'; }).join("");
    preview = !!(opt && (opt.preview || opt.reopen)); curVer = d.v == null ? null : d.v; curKind = "wk";
    b.innerHTML = '<div class="pu" tabindex="-1"><div class="puh"><span class="puk">' + (opt && opt.preview ? "ตัวอย่าง · " : "") + 'งบประจำสัปดาห์</span><h2 id="nlpPuT">' + esc(d.title || "งบประจำสัปดาห์") + "</h2></div>" +
      '<div class="pum">' + (im ? '<div class="puw">' + im + "</div>" : "") + (full ? '<div class="pub">' + full + "</div>" : "") + "</div>" +
      '<div class="pua"><a class="pur" href="earnings.html">ดูพรีวิวงบ</a><button type="button" class="puc" data-pu="close">ปิด</button></div></div>';
    prevFocus = document.activeElement; b.hidden = false; document.documentElement.style.overflow = "hidden";
    b.querySelector(".puc").focus();
  }
  function closeIt() {
    if (!el || el.hidden) return;
    el.hidden = true; document.documentElement.style.overflow = "";
    if (!preview && curVer != null) { if (curKind === "wk") markWk(curVer); else mark(curVer); }
    try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) {}
  }
  window.nlpPopupShow = show; window.nlpPopupShowWk = showWk; window.nlpPopupClose = closeIt;
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-pu]"); if (!t || !el || el.hidden) return;
    if (t.getAttribute("data-pu") === "close") { closeIt(); return; }
    var body = document.getElementById("nlpPuB"); if (!body) return;
    var open = body.hidden; body.hidden = !open; t.setAttribute("aria-expanded", String(open)); t.textContent = open ? "ย่อกลับ" : "อ่านต่อ";
    if (open) { if (!preview && curVer != null) mark(curVer); body.scrollIntoView({ block: "nearest" }); }
  });
  document.addEventListener("keydown", function (e) {
    if (!el || el.hidden) return;
    if (e.key === "Escape") { closeIt(); return; }
    if (e.key !== "Tab") return;
    var bs = [].slice.call(el.querySelectorAll("button,a[href]")), i = bs.indexOf(document.activeElement);   // ให้โฟกัสวนอยู่ในการ์ด
    if (e.shiftKey && i <= 0) { e.preventDefault(); bs[bs.length - 1].focus(); }
    else if (!e.shiftKey && (i < 0 || i === bs.length - 1)) { e.preventDefault(); bs[0].focus(); }
  });
  function norm(d) {   // ข้อมูลจาก Firestore -> ออบเจ็กต์ธรรมดา (เก็บเวลาเป็นมิลลิวินาที เพื่อจำในเครื่องได้)
    function ms(t) { return t && t.toMillis ? t.toMillis() : (t && t.toDate ? t.toDate().getTime() : 0); }
    return { title: d.title || "", events: d.events || "", body: d.body || "", on: d.on !== false, until: ms(d.until), v: ms(d.updatedAt) };
  }
  function normWk(d) {
    function ms(t) { return t && t.toMillis ? t.toMillis() : (t && t.toDate ? t.toDate().getTime() : 0); }
    var im = (Array.isArray(d.images) ? d.images : []).filter(function (u) { return /^data:image\/(jpeg|png|webp);base64,/.test(u); }).slice(0, 4);
    return { title: d.title || "", body: d.body || "", images: im, on: d.on !== false, until: ms(d.until), v: ms(d.updatedAt) };
  }
  var last = null, lastWk = null;
  window.nlpPopupBtn = function () {   // ปุ่ม "ประกาศ" ที่แถบเมนู ไว้เปิดการ์ดล่าสุดซ้ำหลังปิดไปแล้ว (มีเฉพาะตอนมีการ์ดที่ยังไม่หมดอายุ)
    var nav = document.getElementById("nav");
    if (!nav) return;
    if (last && !nav.querySelector('[data-pu-open="a"]')) {
      var b = document.createElement("button"); b.type = "button"; b.className = "nav-search"; b.setAttribute("data-pu-open", "a");
      b.textContent = "📢 ประกาศ"; b.title = "เปิดประกาศล่าสุดอีกครั้ง"; nav.appendChild(b);
    }
    if (lastWk && !nav.querySelector('[data-pu-open="wk"]')) {
      var w = document.createElement("button"); w.type = "button"; w.className = "nav-search"; w.setAttribute("data-pu-open", "wk");
      w.textContent = "📊 งบสัปดาห์นี้"; w.title = "เปิดสรุปงบประจำสัปดาห์อีกครั้ง"; nav.appendChild(w);
    }
  };
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest("[data-pu-open]"); if (!o) return;
    if (o.getAttribute("data-pu-open") === "wk") { if (lastWk) showWk(lastWk, { reopen: true }); }
    else if (last) show(last, { reopen: true });
  });
  function pick(d) {   // คืน true ถ้าเด้งการ์ดขึ้นมาแล้ว
    if (!d || !d.on || !(d.events || d.body)) return false;
    if (d.until && Date.now() > d.until) return false;   // หมดอายุแล้ว
    last = d; window.nlpPopupBtn();
    if (seen(d.v)) return false;                    // เครื่องนี้ปิดการ์ดเวอร์ชันนี้ไปแล้ว (ยังกดปุ่ม "ประกาศ" เปิดดูได้)
    show(d); return true;
  }
  function pickWk(d) {   // การ์ดงบประจำสัปดาห์ เด้งวันละครั้ง และหลบถ้าการ์ดประกาศเพิ่งเด้งไปในหน้านี้
    if (!d || !d.on || !(d.images.length || d.body)) return;
    if (d.until && Date.now() > d.until) return;
    lastWk = d; window.nlpPopupBtn();
    if (seenWk(d.v)) return;
    show_wk_later = d;
  }
  var show_wk_later = null;
  function getDocCached(N, key, name, normFn) {
    var c = window.cacheGet && cacheGet(key, (window.SITE && SITE.cacheMinutes) || 0);
    if (c) return Promise.resolve(c.none ? null : c);
    return N.F.getDoc(N.F.doc(N.db, "content", name)).then(function (s) {
      var d = s.exists() ? normFn(s.data()) : null;
      if (window.cachePut) cachePut(key, d || { none: true });
      return d;
    });
  }
  // การ์ดอวยพรปีใหม่ 2027: เด้ง 1–7 ม.ค. 2027 (เวลาไทย) วันละครั้งต่อเครื่อง ดูตัวอย่างด้วย ?ny=1 หมดช่วงแล้วหายเอง
  var NY_SEEN = "nlp_ny2027_seen", NY_FROM = Date.parse("2027-01-01T00:00:00+07:00"), NY_TO = Date.parse("2027-01-08T00:00:00+07:00");
  function showNY() {
    var test = /[?&]ny=1\b/.test(location.search), now = Date.now(), day = bkkDay();
    if (!test && (now < NY_FROM || now >= NY_TO)) return false;
    try { if (!test && localStorage.getItem(NY_SEEN) === day) return false; } catch (e) {}
    var b = build(), pig = document.querySelector(".brand img, .logo"), fx = "", col = ["#f5b301", "#ff6b81", "#5ec8ff", "#7be08f", "#fff"];
    for (var i = 0; i < 36; i++) fx += '<i style="left:' + ((i * 37) % 100) + "%;background:" + col[i % 5] + ";animation-delay:-" + ((i * 0.41) % 5).toFixed(2) + "s;animation-duration:" + (4 + (i % 4)) + 's"></i>';
    if (!document.getElementById("nlpNyCss")) {
      var st = document.createElement("style"); st.id = "nlpNyCss";
      st.textContent = "#nlpPu .pu.ny{position:relative;background:radial-gradient(circle at 50% 0,#2b4592,#0f1e46 55%,#08112b);color:#fff;border:2px solid #f5b301;border-radius:22px;text-align:center}" +
        "#nlpPu .nyfx{position:absolute;inset:0;overflow:hidden;pointer-events:none}#nlpPu .nyfx i{position:absolute;top:-12px;width:6px;height:11px;border-radius:2px;opacity:.5;animation:nyfall linear infinite}@keyframes nyfall{to{transform:translateY(92vh) rotate(540deg)}}" +
        "#nlpPu .nym{position:relative;overflow:auto;padding:18px 22px 8px;text-shadow:0 1px 6px rgba(0,0,0,.6)}#nlpPu .nym img{display:block;width:96px;height:auto;margin:0 auto 4px}#nlpPu .nyp{font-size:3.2rem;line-height:1.2}" +
        "#nlpPu .ny h2{font-size:1.15rem;color:#fff}#nlpPu .nyy{display:block;font-size:3.6rem;font-weight:800;line-height:1.05;letter-spacing:.04em;color:#ffd54a;margin-bottom:8px}#nlpPu .nym p{text-wrap:balance;margin:.65em 0;font-size:.98rem;line-height:1.75}" +
        "#nlpPu .ny .pua{position:relative;justify-content:center;border-top:0;padding-top:6px;padding-bottom:18px}#nlpPu .ny .pua button{padding:9px 44px}" +
        "@media (prefers-reduced-motion:reduce){#nlpPu .nyfx{display:none}}";
      document.head.appendChild(st);
    }
    preview = true; curVer = null; curKind = "";
    b.innerHTML = '<div class="pu ny" tabindex="-1"><div class="nyfx" aria-hidden="true">' + fx + '</div><div class="nym">' +
      (pig ? '<img src="' + pig.src + '" alt="">' : '<div class="nyp">🐷</div>') +
      '<h2 id="nlpPuT">🎉 Happy New Year<span class="nyy">2027</span></h2>' +
      "<p>ขอให้ปีนี้เป็นปีแห่งโอกาสและความสำเร็จของนักลงทุนทุกคน ขอให้พอร์ตเติบโต</p>" +
      "<p>ไม่ว่าปีที่ผ่านมาจะกำไรหรือขาดทุน ขอให้ทุกบทเรียนกลายเป็นต้นทุนแห่งความสำเร็จในอนาคต</p>" +
      "<p>ขอให้ทุกคนสุขภาพแข็งแรง มีความสุข และมั่งคั่งไปด้วยกันนะครับ 🐷💰</p></div>" +
      '<div class="pua"><button type="button" class="pur" data-pu="close">ขอให้พอร์ตเขียว</button></div></div>';
    try { if (!test) localStorage.setItem(NY_SEEN, day); } catch (e) {}
    prevFocus = document.activeElement; b.hidden = false; document.documentElement.style.overflow = "hidden";
    b.querySelector(".pur").focus();
    return true;
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (window.NLP_NO_GATE || !window.NLP || !NLP.ready) return;
    NLP.ready.then(function (N) {
      var ny = showNY();   // ถ้าการ์ดปีใหม่เด้งแล้ว การ์ดอื่นรอรอบเปิดหน้าถัดไป
      var a = getDocCached(N, "popup", "popup", norm).catch(function () { return null; });   // อ่านไม่ได้ (เช่น ยังไม่ได้วางกฎใหม่) ก็แค่ไม่เด้ง ไม่กระทบหน้าอื่น
      var w = getDocCached(N, "popupWk", "popupWeekly", normWk).catch(function () { return null; });
      return Promise.all([a, w]).then(function (r) {
        if (ny) {   // เก็บไว้ให้กดเปิดจากปุ่มบนเมนูได้
          if (r[0] && r[0].on && (!r[0].until || Date.now() <= r[0].until) && (r[0].events || r[0].body)) last = r[0];
          if (r[1] && r[1].on && (!r[1].until || Date.now() <= r[1].until) && (r[1].images.length || r[1].body)) lastWk = r[1];
          window.nlpPopupBtn(); return;
        }
        var shown = pick(r[0]);
        pickWk(r[1]);
        if (show_wk_later && !shown) showWk(show_wk_later);
      });
    }).catch(function () {});
  });
})();

// ---- ปุ่ม "คัดลอกเป็นรูป" / "บันทึกรูป" ในการ์ดข่าว งบ บทความ บทวิเคราะห์ ทุกหน้า ----
// วาดรูปกว้าง 1080 สูงตามเนื้อหาด้วย canvas เอง (ธีมเดียวกับรูปการ์ดมหภาคหน้าแรก) คัดลอกแล้วกดวางในโพสต์ได้เลย หรือบันทึกเป็นไฟล์ PNG
// ปุ่มถูกเติมให้เองข้างปุ่ม "คัดลอกข้อความ" (data-copytext) ไม่ต้องแก้แม่แบบการ์ดในแต่ละหน้า
(function () {
  var W = 1080, PAD = 60, GOLD = "#f5b301", INK = "#ffffff", MUTED = "#b9c6e6", PANEL = "#16275c";
  var FONT = '"IBM Plex Sans Thai", "Noto Sans Thai", "Sarabun", system-ui, -apple-system, "Segoe UI", sans-serif';
  var CARD_SEL = ".ecard, .npost, #reader", BODY_MAX_H = 2700, MAX_H = 7200, IMG_MAX_H = 900;
  var seg = null; try { if (window.Intl && Intl.Segmenter) seg = new Intl.Segmenter("th", { granularity: "word" }); } catch (e) {}

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) { c.roundRect(x, y, w, h, r); return; }
    r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function tokens(s) {   // ตัดคำไทยด้วย Intl.Segmenter (ไม่มีก็ตัดทีละตัวอักษรโดยให้สระ/วรรณยุกต์ติดกับพยัญชนะ)
    if (seg) return Array.from(seg.segment(s), function (x) { return x.segment; });
    var out = []; Array.from(s).forEach(function (ch) { if (/[ัิ-ฺ็-๎]/.test(ch) && out.length) out[out.length - 1] += ch; else out.push(ch); });
    return out;
  }
  function wrapText(c, text, maxW) {   // คืนอาร์เรย์บรรทัด ("" = เว้นบรรทัดระหว่างย่อหน้า)
    var lines = [];
    String(text).split("\n").forEach(function (para) {
      para = para.replace(/\s+$/, "");
      if (!para.trim()) { if (lines.length && lines[lines.length - 1] !== "") lines.push(""); return; }
      var line = "";
      tokens(para).forEach(function (tk) {
        if (c.measureText(line + tk).width <= maxW) { line += tk; return; }
        if (line.trim()) { lines.push(line.replace(/\s+$/, "")); line = ""; }
        tk = tk.replace(/^\s+/, "");
        if (c.measureText(tk).width <= maxW) { line = tk; return; }
        Array.from(tk).forEach(function (ch) { if (c.measureText(line + ch).width > maxW) { lines.push(line); line = ""; } line += ch; });
      });
      if (line.trim()) lines.push(line.replace(/\s+$/, ""));
    });
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines;
  }

  // ---- อ่านข้อมูลจากการ์ดในหน้า ----
  function firstText(el) { if (!el) return ""; var n = el.firstChild; while (n && n.nodeType !== 3) n = n.nextSibling; return (n ? n.textContent : el.textContent).trim(); }
  function cardData(card) {
    var q = function (s) { return card.querySelector(s); }, d = { key: "post", kind: "ข่าว", title: "", sub: "", date: "", text: "", alt: "", tickers: [] };
    if (card.matches(".ecard")) {
      var prev = (q(".ehead .kind") || {}).textContent; d.kind = (prev || "").trim() === "พรีวิว" ? "พรีวิวงบ" : "งบหุ้นรายตัว"; d.key = d.kind === "พรีวิวงบ" ? "preview" : "earnings";
      var sym = (q(".esym") || {}).textContent; d.title = sym && sym.trim() !== "งบ" ? sym.trim() : ""; d.sub = ((q(".eper") || {}).textContent || "").trim();
      d.date = firstText(q(".ntime")); d.text = ((q(".etext") || {}).textContent || "");
    } else if (card.matches("#reader")) {
      d.kind = ((q(".ameta .badge") || {}).textContent || "บทความ").trim(); d.key = d.kind === "บทวิเคราะห์" ? "analysis" : "article";
      d.title = ((q("h2") || {}).textContent || "").trim(); d.date = firstText(q(".ameta > span:not(.badge)"));
      d.text = ((q(".rbody") || {}).textContent || ""); d.alt = ((q(".sum") || {}).textContent || "").trim();
      if (!d.text.trim()) { d.text = d.alt; d.alt = ""; }
      var fl = d.text.replace(/^\s+/, "").split("\n")[0].trim();   // เนื้อบทความบางชิ้นขึ้นต้นด้วยหัวข้อซ้ำ ตัดออก
      if (fl && d.title && (fl === d.title || d.title.indexOf(fl) === 0)) d.text = d.text.replace(/^\s+/, "").slice(fl.length);
    } else {
      d.key = "news"; d.date = firstText(q(".ntime")); d.text = ((q(".ntext") || {}).textContent || "");
    }
    d.alt = d.alt.replace(/https?:\/\/\S+/g, "").replace(/[ \t]{2,}/g, " ").trim();
    d.text = d.text.replace(/https?:\/\/\S+/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    var seen = {}; card.querySelectorAll("[data-tkmenu]").forEach(function (b) { var t = (b.getAttribute("data-tkmenu") || "").trim(); if (t && !seen[t]) { seen[t] = 1; d.tickers.push(t); } });
    d.tickers = d.tickers.slice(0, 10);
    return d;
  }
  function imageSrcs(card) {   // รูปที่โหลดแล้วในการ์ด + รูปที่ยังไม่โหลด (ดึงด้วย getImgs ของหน้านั้น ถ้ามี)
    var ph = card.querySelector(".nimgs.ph[data-imgs]");
    var p = ph && typeof window.getImgs === "function" ? window.getImgs(ph.getAttribute("data-imgs")).catch(function () { return []; }) : Promise.resolve(null);
    return p.then(function (arr) {
      var s = arr || Array.prototype.map.call(card.querySelectorAll(".nimgs img, .rimgs img"), function (i) { return i.getAttribute("src"); });
      return (s || []).filter(function (u) { return typeof u === "string" && /^data:image\//.test(u); }).slice(0, 6);
    });
  }
  function loadImg(src) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i.naturalWidth ? i : null); }; i.onerror = function () { res(null); }; i.src = src; }); }

  // ---- วาด ----
  function draw(d, imgs) {
    var m = document.createElement("canvas").getContext("2d"), innerW = W - PAD * 2 - 88, y = 214 + 52 + 40;
    var titleLines = [], subLine = "";
    if (d.title) { m.font = "700 60px " + FONT; titleLines = wrapText(m, d.title, W - PAD * 2); y += titleLines.length * 76; }
    if (d.sub) { subLine = d.sub; y += 50; }
    y += 14;
    var fs, lh, lines, trunc = false, sizes = [46, 42, 40], hOf = function (ls, l) { return ls.reduce(function (n, t) { return n + (t === "" ? Math.round(l * 0.5) : l); }, 0); };
    function fit(text) {   // ลองขนาดใหญ่ไปเล็ก (ไม่เล็กกว่า 40px ให้อ่านออกบนมือถือ) คืน true ถ้าไม่ต้องตัด
      for (var i = 0; i < sizes.length; i++) { fs = sizes[i]; lh = Math.round(fs * 1.55); m.font = "400 " + fs + "px " + FONT; lines = wrapText(m, text, innerW); if (hOf(lines, lh) <= BODY_MAX_H) return true; }
      return false;
    }
    if (!fit(d.text)) {
      if (!(d.alt && fit(d.alt))) {   // บทความยาวมีสรุปก็ใช้สรุป ไม่มีก็ตัดเนื้อ
        fit(d.alt || d.text); trunc = true;
        while (lines.length > 1 && hOf(lines, lh) > BODY_MAX_H) lines.pop();
        var cut = lines.lastIndexOf("");   // ถอยไปจบที่ย่อหน้า ถ้าไม่เสียเนื้อเกินครึ่ง
        if (cut > lines.length * 0.5) lines = lines.slice(0, cut);
        else { var last = lines[lines.length - 1]; while (last.length > 1 && m.measureText(last + "…").width > innerW) last = last.slice(0, -1); lines[lines.length - 1] = last + "…"; }
      }
    }
    var panelY = y, panelH = 44 + hOf(lines, lh) + 44 + (trunc ? 54 : 0);
    y = panelY + panelH + 30;
    var plan = [];
    imgs.forEach(function (im) {
      var s = Math.min((W - PAD * 2) / im.naturalWidth, IMG_MAX_H / im.naturalHeight, 1.6), dw = Math.round(im.naturalWidth * s), dh = Math.round(im.naturalHeight * s);
      if (y + dh + 330 > MAX_H) return;
      plan.push({ im: im, x: Math.round((W - dw) / 2), y: y, w: dw, h: dh }); y += dh + 24;
    });
    var tkRows = [], tkX = PAD, tkY = y;
    m.font = "600 30px " + FONT;
    d.tickers.forEach(function (t) {
      var w = Math.round(m.measureText(t).width + 40);
      if (tkX + w > W - PAD) { tkX = PAD; tkY += 66; }
      tkRows.push({ t: t, x: tkX, y: tkY, w: w }); tkX += w + 14;
    });
    var H = (d.tickers.length ? tkY + 52 : y - 24) + 44 + 14;

    var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
    var g = c.createLinearGradient(0, 0, W * 0.45, H); g.addColorStop(0, "#1b3180"); g.addColorStop(0.5, "#0f1f4d"); g.addColorStop(1, "#070e26"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    var r = c.createRadialGradient(950, 120, 0, 950, 120, 600); r.addColorStop(0, "rgba(120,145,255,.32)"); r.addColorStop(1, "rgba(120,145,255,0)"); c.fillStyle = r; c.fillRect(0, 0, W, 900);
    r = c.createRadialGradient(60, H - 120, 0, 60, H - 120, 680); r.addColorStop(0, "rgba(245,179,1,.12)"); r.addColorStop(1, "rgba(245,179,1,0)"); c.fillStyle = r; c.fillRect(0, Math.max(0, H - 900), W, 900);
    // หัว: โลโก้ + ชื่อ + วันที่โพสต์
    c.save(); c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = 24; c.fillStyle = GOLD; c.beginPath(); c.arc(112, 112, 58, 0, Math.PI * 2); c.fill(); c.restore();
    var logo = document.querySelector(".brand img, .logo");
    if (logo && logo.complete && logo.naturalWidth) { c.save(); c.beginPath(); c.arc(112, 112, 53, 0, Math.PI * 2); c.clip(); c.drawImage(logo, 59, 59, 106, 106); c.restore(); }
    c.fillStyle = INK; c.textAlign = "left"; c.font = "700 48px " + FONT; c.fillText("นักลงพุง", 190, 126);
    var dt = d.date || new Intl.DateTimeFormat("th-TH", { timeZone: "Asia/Bangkok", day: "numeric", month: "short", year: "numeric" }).format(new Date());
    c.font = "400 28px " + FONT; var dw0 = c.measureText(dt).width + 48, dx = W - PAD - dw0;
    c.fillStyle = "rgba(255,255,255,.08)"; rr(c, dx, 84, dw0, 56, 28); c.fill(); c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 2; rr(c, dx, 84, dw0, 56, 28); c.stroke();
    c.fillStyle = MUTED; c.textAlign = "center"; c.fillText(dt, dx + dw0 / 2, 121);
    // ป้ายประเภท + หัวข้อ
    c.font = "700 28px " + FONT; var kw = c.measureText(d.kind).width + 56; c.fillStyle = GOLD; rr(c, PAD, 214, kw, 52, 26); c.fill();
    c.fillStyle = "#14213d"; c.textAlign = "center"; c.fillText(d.kind, PAD + kw / 2, 251);
    var ty = 214 + 52 + 40; c.textAlign = "left";
    if (titleLines.length) { c.fillStyle = INK; c.font = "700 60px " + FONT; titleLines.forEach(function (l, k) { c.fillText(l, PAD, ty + 52 + k * 76); }); ty += titleLines.length * 76; }
    if (subLine) { c.fillStyle = MUTED; c.font = "400 32px " + FONT; c.fillText(subLine, PAD, ty + 34); }
    // กรอบเนื้อหา
    c.save(); c.shadowColor = "rgba(0,0,0,.38)"; c.shadowBlur = 38; c.shadowOffsetY = 14; c.fillStyle = PANEL; rr(c, PAD, panelY, W - PAD * 2, panelH, 36); c.fill(); c.restore();
    var pg = c.createLinearGradient(0, panelY, 0, panelY + panelH); pg.addColorStop(0, "rgba(255,255,255,.11)"); pg.addColorStop(1, "rgba(255,255,255,.03)"); c.fillStyle = pg; rr(c, PAD, panelY, W - PAD * 2, panelH, 36); c.fill();
    c.strokeStyle = "rgba(255,255,255,.17)"; c.lineWidth = 2; rr(c, PAD + 1, panelY + 1, W - PAD * 2 - 2, panelH - 2, 35); c.stroke();
    c.fillStyle = GOLD; rr(c, PAD + 40, panelY - 1, W - PAD * 2 - 80, 8, 4); c.fill();
    c.fillStyle = INK; c.font = "400 " + fs + "px " + FONT; c.textAlign = "left";
    var ly = panelY + 44; lines.forEach(function (l) { if (l === "") { ly += Math.round(lh * 0.5); return; } c.fillText(l, PAD + 44, ly + Math.round(fs * 1.08)); ly += lh; });
    if (trunc) { c.fillStyle = GOLD; c.font = "600 28px " + FONT; c.fillText("อ่านต่อที่นักลงพุง ›", PAD + 44, panelY + panelH - 38); }
    plan.forEach(function (p) { c.save(); rr(c, p.x, p.y, p.w, p.h, 24); c.clip(); c.drawImage(p.im, p.x, p.y, p.w, p.h); c.restore(); });
    tkRows.forEach(function (p) {
      c.fillStyle = "rgba(255,255,255,.1)"; rr(c, p.x, p.y, p.w, 52, 26); c.fill(); c.strokeStyle = "rgba(245,179,1,.55)"; c.lineWidth = 2; rr(c, p.x, p.y, p.w, 52, 26); c.stroke();
      c.fillStyle = INK; c.font = "600 30px " + FONT; c.textAlign = "center"; c.fillText(p.t, p.x + p.w / 2, p.y + 36);
    });
    c.fillStyle = GOLD; c.fillRect(0, H - 14, W, 14);
    return cv;
  }
  // ---- แบบแบ่งหน้า: เนื้อยาวแตกเป็นหลายรูป 1080x1350 (สัดส่วนที่ Facebook แสดงเต็ม) ตัวหนังสือ 42px ไม่ต้องย่อ ----
  var PH = 1350, PAGE_LH = 66, MAX_PAGES = 8, MAX_TEXT_PAGES = 6;
  function paintBg(c, H) {
    var g = c.createLinearGradient(0, 0, W * 0.45, H); g.addColorStop(0, "#1b3180"); g.addColorStop(0.5, "#0f1f4d"); g.addColorStop(1, "#070e26"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    var r = c.createRadialGradient(950, 120, 0, 950, 120, 600); r.addColorStop(0, "rgba(120,145,255,.32)"); r.addColorStop(1, "rgba(120,145,255,0)"); c.fillStyle = r; c.fillRect(0, 0, W, H);
    r = c.createRadialGradient(60, H - 120, 0, 60, H - 120, 680); r.addColorStop(0, "rgba(245,179,1,.12)"); r.addColorStop(1, "rgba(245,179,1,0)"); c.fillStyle = r; c.fillRect(0, 0, W, H);
  }
  function paintHead(c, pill) {
    c.save(); c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = 24; c.fillStyle = GOLD; c.beginPath(); c.arc(112, 112, 58, 0, Math.PI * 2); c.fill(); c.restore();
    var logo = document.querySelector(".brand img, .logo");
    if (logo && logo.complete && logo.naturalWidth) { c.save(); c.beginPath(); c.arc(112, 112, 53, 0, Math.PI * 2); c.clip(); c.drawImage(logo, 59, 59, 106, 106); c.restore(); }
    c.fillStyle = INK; c.textAlign = "left"; c.font = "700 48px " + FONT; c.fillText("นักลงพุง", 190, 126);
    c.font = "400 28px " + FONT; var w0 = c.measureText(pill).width + 48, x = W - PAD - w0;
    c.fillStyle = "rgba(255,255,255,.08)"; rr(c, x, 84, w0, 56, 28); c.fill(); c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 2; rr(c, x, 84, w0, 56, 28); c.stroke();
    c.fillStyle = MUTED; c.textAlign = "center"; c.fillText(pill, x + w0 / 2, 121);
  }
  function paintPanel(c, y, h) {
    c.save(); c.shadowColor = "rgba(0,0,0,.38)"; c.shadowBlur = 38; c.shadowOffsetY = 14; c.fillStyle = PANEL; rr(c, PAD, y, W - PAD * 2, h, 36); c.fill(); c.restore();
    var pg = c.createLinearGradient(0, y, 0, y + h); pg.addColorStop(0, "rgba(255,255,255,.11)"); pg.addColorStop(1, "rgba(255,255,255,.03)"); c.fillStyle = pg; rr(c, PAD, y, W - PAD * 2, h, 36); c.fill();
    c.strokeStyle = "rgba(255,255,255,.17)"; c.lineWidth = 2; rr(c, PAD + 1, y + 1, W - PAD * 2 - 2, h - 2, 35); c.stroke();
    c.fillStyle = GOLD; rr(c, PAD + 40, y - 1, W - PAD * 2 - 80, 8, 4); c.fill();
  }
  function textLines(d) { var m = document.createElement("canvas").getContext("2d"); m.font = "400 42px " + FONT; return wrapText(m, d.text, W - PAD * 2 - 88); }
  function linesH(ls) { return ls.reduce(function (n, t) { return n + (t === "" ? PAGE_LH / 2 : PAGE_LH); }, 0); }
  function drawPages(d, imgs) {
    var m = document.createElement("canvas").getContext("2d"), lines = textLines(d), titleLines = [];
    if (d.title) { m.font = "700 60px " + FONT; titleLines = wrapText(m, d.title, W - PAD * 2); }
    var p1Top = 214 + 52 + 40 + titleLines.length * 76 + (d.sub ? 50 : 0) + 14, bottom = PH - 150, topN = 190, pages = [], i = 0, trunc = false;
    while (i < lines.length || !pages.length) {
      var top = pages.length ? topN : p1Top, cap = bottom - top - 88, used = 0, pl = [];
      while (i < lines.length) { var h = lines[i] === "" ? PAGE_LH / 2 : PAGE_LH; if (used + h > cap) break; pl.push(lines[i]); used += h; i++; }
      while (pl.length && pl[pl.length - 1] === "") { pl.pop(); used -= PAGE_LH / 2; }
      while (i < lines.length && lines[i] === "") i++;
      pages.push({ lines: pl, top: top, cap: cap });
      if (pages.length >= MAX_TEXT_PAGES && i < lines.length) { trunc = true; break; }
    }
    if (trunc) { var lp = pages[pages.length - 1]; while (lp.lines.length > 1 && linesH(lp.lines) + 54 > lp.cap) lp.lines.pop(); }
    var imgPages = imgs.slice(0, Math.max(0, MAX_PAGES - pages.length)), total = pages.length + imgPages.length, out = [];
    var dt = d.date || new Intl.DateTimeFormat("th-TH", { timeZone: "Asia/Bangkok", day: "numeric", month: "short", year: "numeric" }).format(new Date());
    function frame(k) {
      var cv = document.createElement("canvas"); cv.width = W; cv.height = PH; var c = cv.getContext("2d");
      paintBg(c, PH); paintHead(c, dt + "  ·  " + k + "/" + total); return { cv: cv, c: c };
    }
    function foot(c, k) {
      if (k === total) {   // หน้าสุดท้าย: ชื่อหุ้นที่เกี่ยวข้อง
        var x = PAD; c.font = "600 30px " + FONT;
        d.tickers.forEach(function (t) {
          var w = Math.round(c.measureText(t).width + 40); if (x + w > W - PAD) return;
          c.fillStyle = "rgba(255,255,255,.1)"; rr(c, x, PH - 110, w, 52, 26); c.fill(); c.strokeStyle = "rgba(245,179,1,.55)"; c.lineWidth = 2; rr(c, x, PH - 110, w, 52, 26); c.stroke();
          c.fillStyle = INK; c.textAlign = "center"; c.fillText(t, x + w / 2, PH - 74); x += w + 14;
        });
      } else { c.fillStyle = MUTED; c.font = "400 30px " + FONT; c.textAlign = "right"; c.fillText("อ่านต่อหน้าถัดไป ›", W - PAD, PH - 70); }
      c.fillStyle = GOLD; c.fillRect(0, PH - 14, W, 14);
    }
    pages.forEach(function (pg, idx) {
      var k = idx + 1, f = frame(k), c = f.c, last = idx === pages.length - 1, ph = last ? Math.max(140, linesH(pg.lines) + 88 + (trunc && idx === pages.length - 1 ? 54 : 0)) : bottom - pg.top;
      if (k === 1) {
        c.font = "700 28px " + FONT; var kw = c.measureText(d.kind).width + 56; c.fillStyle = GOLD; rr(c, PAD, 214, kw, 52, 26); c.fill();
        c.fillStyle = "#14213d"; c.textAlign = "center"; c.fillText(d.kind, PAD + kw / 2, 251);
        var ty = 214 + 52 + 40; c.textAlign = "left";
        if (titleLines.length) { c.fillStyle = INK; c.font = "700 60px " + FONT; titleLines.forEach(function (l, j) { c.fillText(l, PAD, ty + 52 + j * 76); }); ty += titleLines.length * 76; }
        if (d.sub) { c.fillStyle = MUTED; c.font = "400 32px " + FONT; c.fillText(d.sub, PAD, ty + 34); }
      }
      paintPanel(c, pg.top, ph);
      c.fillStyle = INK; c.font = "400 42px " + FONT; c.textAlign = "left";
      var ly = pg.top + 44; pg.lines.forEach(function (l) { if (l === "") { ly += PAGE_LH / 2; return; } c.fillText(l, PAD + 44, ly + 46); ly += PAGE_LH; });
      if (trunc && idx === pages.length - 1) { c.fillStyle = GOLD; c.font = "600 30px " + FONT; c.fillText("อ่านต่อที่นักลงพุง ›", PAD + 44, pg.top + ph - 34); }
      foot(c, k); out.push(f.cv);
    });
    imgPages.forEach(function (im, idx) {
      var k = pages.length + idx + 1, f = frame(k), c = f.c, bw = W - PAD * 2, bh = bottom - topN;
      var s = Math.min(bw / im.naturalWidth, bh / im.naturalHeight, 1.6), dw = Math.round(im.naturalWidth * s), dh = Math.round(im.naturalHeight * s), x = Math.round((W - dw) / 2), y = topN + Math.round((bh - dh) / 2);
      c.save(); rr(c, x, y, dw, dh, 24); c.clip(); c.drawImage(im, x, y, dw, dh); c.restore();
      foot(c, k); out.push(f.cv);
    });
    return out;
  }
  function toBlob(cv) { return new Promise(function (res, rej) { cv.toBlob(function (b) { b ? res(b) : rej(new Error("toBlob")); }, "image/png"); }); }
  function makeBlobs(card) {   // คืน {blobs:[...], d} ข้อความสั้น = รูปเดียว ข้อความยาว = หลายหน้า
    var d = cardData(card);
    var fonts = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('400 40px "IBM Plex Sans Thai"'), document.fonts.load('700 40px "IBM Plex Sans Thai"'), document.fonts.load('600 30px "IBM Plex Sans Thai"')]).catch(function () {}) : Promise.resolve();
    return Promise.all([fonts, imageSrcs(card)]).then(function (r) { return Promise.all(r[1].map(loadImg)); }).then(function (imgs) {
      imgs = imgs.filter(Boolean);
      var cvs = linesH(textLines(d)) > 1000 ? drawPages(d, imgs) : [draw(d, imgs)];
      return Promise.all(cvs.map(toBlob));
    }).then(function (bl) { return { blobs: bl, d: d }; });
  }
  function fname(d, i, n) { return "naklongpoong-" + d.key + (d.title && /^[A-Za-z0-9.\-]+$/.test(d.title) ? "-" + d.title : "") + "-" + new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(new Date()) + (n > 1 ? "-p" + (i + 1) : "") + ".png"; }
  function download(blob, name) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  function flash(b, text, keep) {
    var old = b.getAttribute("data-label") || b.textContent; b.setAttribute("data-label", old); b.textContent = text; clearTimeout(b._t);
    if (!keep) b._t = setTimeout(function () { b.textContent = old; }, 2200);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-imgcopy], [data-imgsave]"); if (!b || b._busy) return;
    var card = b.closest(CARD_SEL); if (!card) return;
    var copy = b.hasAttribute("data-imgcopy"); b._busy = true; flash(b, "กำลังสร้างรูป...", true);
    var done = function (msg) { b._busy = false; flash(b, msg); };
    if (!card._pg || Date.now() - card._pg.t > 300000) { card._pg = { t: Date.now(), p: makeBlobs(card) }; b._page = 0; }   // จำรูปที่สร้างแล้ว 5 นาที
    var p = card._pg.p;
    if (copy) {
      var idx = b._page || 0, canClip = window.ClipboardItem && navigator.clipboard && navigator.clipboard.write;
      var item = p.then(function (r) { return r.blobs[Math.min(idx, r.blobs.length - 1)]; });
      var ok = function (r) {
        var n = r.blobs.length; b._page = (idx + 1) % n;
        done(n > 1 ? "คัดลอกหน้า " + (idx + 1) + "/" + n + " แล้ว กดอีกครั้งเพื่อหน้า " + (b._page + 1) : "คัดลอกรูปแล้ว กดวางได้เลย");
      };
      if (canClip) {   // ต้องเรียก clipboard.write ทันทีในจังหวะกด (Safari) โดยส่ง Promise ของรูปเข้าไป
        navigator.clipboard.write([new ClipboardItem({ "image/png": item })]).then(function () { p.then(ok); }, function () {
          p.then(function (r) { r.blobs.forEach(function (bl, i) { setTimeout(function () { download(bl, fname(r.d, i, r.blobs.length)); }, i * 500); }); done("คัดลอกไม่ได้ โหลดไฟล์ให้แทน"); }, function () { done("สร้างรูปไม่สำเร็จ"); });
        });
      } else {
        p.then(function (r) { r.blobs.forEach(function (bl, i) { setTimeout(function () { download(bl, fname(r.d, i, r.blobs.length)); }, i * 500); }); done("เบราว์เซอร์นี้คัดลอกรูปไม่ได้ โหลดไฟล์ให้แทน"); }, function () { done("สร้างรูปไม่สำเร็จ"); });
      }
      return;
    }
    p.then(function (r) {
      var n = r.blobs.length, files = [];
      try { files = r.blobs.map(function (bl, i) { return new File([bl], fname(r.d, i, n), { type: "image/png" }); }); } catch (x) {}
      if (files.length && navigator.canShare && navigator.canShare({ files: files }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
        return navigator.share({ files: files }).catch(function (x) { if (x && x.name !== "AbortError") throw x; }).then(function () { done("บันทึกรูป"); });
      }
      r.blobs.forEach(function (bl, i) { setTimeout(function () { download(bl, fname(r.d, i, n)); }, i * 500); });
      done(n > 1 ? "โหลดรูปแล้ว " + n + " หน้า" : "โหลดรูปแล้ว");
    }).catch(function () { done("สร้างรูปไม่สำเร็จ"); });
  });

  // เติมปุ่มข้างปุ่ม "คัดลอกข้อความ" ในการ์ดทุกใบ (การ์ดถูกวาดใหม่บ่อย จึงเฝ้าดูแล้วเติมซ้ำ)
  var queued = false;
  function addButtons() {
    queued = false;
    document.querySelectorAll("[data-copytext]:not([data-imgdone])").forEach(function (b) {
      b.setAttribute("data-imgdone", "1");
      if (!b.closest(CARD_SEL)) return;
      b.insertAdjacentHTML("afterend", '<button class="linkbtn" type="button" data-imgcopy>คัดลอกเป็นรูป</button><button class="linkbtn" type="button" data-imgsave>บันทึกรูป</button>');
    });
  }
  function schedule() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(addButtons); } }
  function start() { addButtons(); try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

// ---------- โครงหน้าบนจอคอม (1000px ขึ้นไป): แถบบน + นับถอยหลัง FOMC + เมนูซ้าย ----------
// หน้าแรกมีแถบของตัวเอง ใช้ร่วมแค่เมนูซ้าย (nlpSide) หน้าด้านในสร้างทั้งชุดให้อัตโนมัติ จอเล็กไม่เปลี่ยนอะไร
window.nlpSide = function (el, current) {
  var S = window.SITE || {};
  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    index: '<path d="M3 11l9-8 9 8v10H3z"/>', feed: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    health: '<path d="M3 12h4l2-5 4 10 2-5h6"/><path d="M12 3v3M10.5 4.5h3"/>', events: '<path d="M5 6h14v14H5zM5 10h14M9 3v5M15 3v5"/>', jensen: '<path d="M3 17l5-5 4 3 8-9"/><circle cx="8" cy="12" r="1.5"/><circle cx="12" cy="15" r="1.5"/>', news: '<path d="M2 12h4l3-8 4 16 3-8h6"/>', cyber: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', scan: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', earnings: '<path d="M4 4h16v16H4zM4 10h16M10 4v16"/>', articles: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 13h7M9 17h7"/>',
    basics: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/>', invest: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    map: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 7l3 3M14 14l3 3"/>', fundflow: '<path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 13l-4 4 4 4"/>',
    board: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    legends: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M10 17h4"/>',
    stars: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-3 5 3-1.5-8.5"/>', f13: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>', econ: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    course: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>', legend: '<path d="M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c1-5 15-5 16 0"/>',
    calc: '<path d="M4 20h16M6 16v-4M11 16V9M16 16V6"/>', value: '<path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM8 21h8"/>', rr: '<path d="M4 5h16M4 19h16M12 5v14"/>', drprem: '<path d="M4 8h13M14 4l4 4-4 4M20 16H7"/>',
    dr: '<path d="M6 20v-7M12 20V6M18 20v-11M3 20h18"/>', etf: '<path d="M21 12A9 9 0 1 1 12 3v9z"/>', ipo: '<path d="M12 3v18M3 12h18"/>'
  };
  var G = [
    ["", [["index", "index.html", "หน้าแรก", 1], ["feed", "feed.html", "ฟีดของฉัน", 1], ["board", "board.html", "กระดานสมาชิก", S.board]]],
    ["ติดตามตลาด", [["news", "news.html", "ข่าว", S.news], ["scan", "news.html?view=scan", "หุ้นสแกน", S.news], ["earnings", "earnings.html", "พรีวิวงบ & งบ", S.earnings], ["articles", "articles.html", "บทความ & บทวิเคราะห์", S.articles]]],
    ["เรียนรู้", [["basics", "basics.html", "ความรู้พื้นฐาน", S.basics], ["invest", "invest.html", "แนวทางการลงทุน", S.invest], ["map", "map.html", "Mind Map การลงทุน", S.map], ["cyber", "cyber.html", "Mind Map ไซเบอร์", S.cyber], ["health", "health.html", "Mind Map สุขภาพ", S.health], ["jensen", "jensen.html", "มหากาพย์ NVIDIA", S.jensen],
      ["fundflow", "fundflow.html", "เงินไหลไปไหน", S.fundflow], ["stars", "stars.html", "7 นางฟ้า", S.stars], ["f13", "13f.html", "13F นักลงทุนดัง", S.f13], ["legends", "legends.html", "เส้นทางเซียน", S.legends], ["econ", "econ.html", "ตัวเลขเศรษฐกิจ", S.econ],
      ["course", "course.html", "นักลงพุงลุยวอลล์สตรีท", S.course], ["legend", "articles.html?type=legend", "Legends", S.articles], ["events", "events.html", "งานประชุมนักลงทุน", S.events]]],
    ["เครื่องคำนวณ", [["value", "valuation.html", "มูลค่าหุ้น (DCF)", S.value], ["calc", "calc.html", "ดอกเบี้ยทบต้น", S.calc], ["rr", "rr.html", "ความคุ้มเสี่ยง", S.rr], ["drprem", "drprem.html", "Premium DR", S.drprem]]],
    ["รายชื่อ", [["dr", "dr.html", "รวม DR", 1], ["etf", "etf.html", "ETF", S.etf], ["ipo", "ipo.html", "หุ้น IPO ใหม่", S.ipo]]]
  ];
  el.innerHTML = G.map(function (g) {
    var rows = g[1].filter(function (x) { return x[3]; }).map(function (x) {
      return '<a data-key="' + x[0] + '" href="' + x[1] + '"' + (x[0] === current ? ' class="on" aria-current="page"' : "") + ">" + ico(I[x[0]]) + "<span>" + x[2] + "</span></a>";
    }).join("");
    return rows && g[0] ? "<h4>" + g[0] + "</h4>" + rows : rows;
  }).join("");
};

document.addEventListener("DOMContentLoaded", function () {
  var hero = document.querySelector("main.wrap > header.hero");
  if (window.NLP_NO_GATE || !hero || !hero.querySelector("#nav") || document.querySelector(".shx")) return;
  var css = document.createElement("style");
  css.textContent = ".shx{display:none}" +
    "@media (min-width:1000px){" +
    "html.locked .shx{display:none!important}" +
    "body{position:relative;padding-left:230px;min-height:1000px}" +
    ".shx-top{display:flex;align-items:center;gap:28px;margin-left:-230px;padding:10px 24px;background:var(--surface);border-bottom:1px solid var(--line)}" +
    ".shx-brand{display:flex;align-items:center;gap:10px;width:200px;flex:none;font-weight:700;font-size:1.35rem;color:var(--ink);text-decoration:none}" +
    ".shx-brand img{height:52px;width:auto}" +
    ".shx-search{flex:1;max-width:600px;text-align:left;font:inherit;color:var(--muted);background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:9px 20px;cursor:pointer}" +
    ".shx-search:hover{border-color:var(--gold)}" +
    ".shx-bar{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 18px;margin-left:-230px;padding:10px 16px;color:#fff;background:linear-gradient(90deg,#0f1e46,#1b2f66);border-bottom:3px solid var(--gold);font-size:.95rem}" +
    ".shx-bar[hidden]{display:none}" +
    ".shx-bar em{font-style:normal;color:#ffd45e;font-weight:600}" +
    ".shx-clock{display:flex;gap:6px}" +
    ".shx-clock span{display:block;min-width:54px;padding:2px 4px;border-radius:8px;background:rgba(255,255,255,.12);font-size:.66rem;color:#c9d5f2;line-height:1.4;text-align:center}" +
    ".shx-clock b{display:block;font-size:1.1rem;color:#fff;font-variant-numeric:tabular-nums;line-height:1.25}" +
    ".shx-bar a{background:var(--gold);color:#14213d;font-weight:700;border-radius:8px;padding:5px 14px;text-decoration:none}" +
    ".shx-side{display:block;position:absolute;left:0;width:230px;padding:14px 12px 24px;background:var(--surface);border-right:1px solid var(--line);border-bottom:1px solid var(--line)}" +
    ".shx-side h4{margin:14px 10px 4px;font-size:.75rem;font-weight:600;color:var(--muted)}" +
    ".shx-side a{display:flex;align-items:center;gap:12px;padding:7px 10px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:.93rem;line-height:1.4}" +
    ".shx-side a:hover{background:var(--bg)}" +
    ".shx-side a.on{background:var(--accent-soft);font-weight:700}" +
    ".shx-side svg{width:19px;height:19px;flex:none;color:var(--accent)}" +
    /* หัวสีกรมท่าเดิมเหลือแค่ชื่อหน้ากับช่องใช้งาน โลโก้กับปุ่มเมนูย้ายไปอยู่แถบบนและเมนูซ้ายแล้ว */
    "main.wrap>header.hero .brand img,main.wrap>header.hero #nav>a,main.wrap>header.hero #nav>.nav-more,main.wrap>header.hero #nav>.nav-search{display:none}" +
    "main.wrap>header.hero #nav{margin-bottom:0;justify-content:flex-end}" +
    "}";
  document.head.appendChild(css);

  var img = hero.querySelector(".brand img"), page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  if (page === "articles" && /[?&]type=legend/.test(location.search)) page = "legend";
  if (page === "news" && /[?&]view=scan/.test(location.search)) page = "scan";
  var top = document.createElement("div"); top.className = "shx shx-top";
  top.innerHTML = '<a class="shx-brand" href="index.html"><img alt="">นักลงพุง</a><button type="button" class="shx-search" data-search>ค้นหาข่าว งบ บทความ และ DR</button>';
  if (img) top.querySelector("img").src = img.src;
  var bar = document.createElement("div"); bar.className = "shx shx-bar"; bar.hidden = true;
  var side = document.createElement("nav"); side.className = "shx shx-side"; side.setAttribute("aria-label", "เมนูหลัก");
  window.nlpSide(side, page);
  document.body.insertBefore(side, document.body.firstChild);
  document.body.insertBefore(bar, side);
  document.body.insertBefore(top, bar);
  function place() {
    side.style.top = (bar.hidden ? top : bar).offsetTop + (bar.hidden ? top : bar).offsetHeight + "px";
    document.body.style.minHeight = window.innerWidth >= 1000 ? side.offsetTop + side.offsetHeight + "px" : "";
  }

  var next = (window.FOMC || []).filter(function (f) { return Date.parse(f.at) > Date.now(); })[0];
  if (next) {
    var t = Date.parse(next.at);
    var at = new Intl.DateTimeFormat("th-TH", { timeZone: "Asia/Bangkok", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(t));
    bar.innerHTML = "<span>ประชุมเฟดรอบหน้า <em>" + next.d + "</em> · ประกาศผล " + at + ' น. (เวลาไทย)</span><div class="shx-clock" role="timer"><span><b></b>วัน</span><span><b></b>ชม.</span><span><b></b>นาที</span><span><b></b>วินาที</span></div>' +
      (window.SITE && SITE.econLive ? '<a href="econ.html#calendar">ดูปฏิทินตัวเลข</a>' : "");
    var cells = bar.querySelectorAll("b"), iv;
    var two = function (n) { return n < 10 ? "0" + n : String(n); };
    var tick = function () {
      var s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60].forEach(function (v, i) { cells[i].textContent = two(v); });
      if (s === 0) clearInterval(iv);
    };
    iv = setInterval(tick, 1000); tick(); bar.hidden = false;
  }
  place();
  window.addEventListener("resize", place); window.addEventListener("load", place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(top);
});

// ---------- สีพื้นหลังที่แต่ละคนเลือกเอง (จำไว้ในเครื่องนั้น ไม่ได้เก็บขึ้นเซิร์ฟเวอร์) ----------
// สีอ่อนบังคับธีมสว่าง ตัวหนังสือจะได้อ่านออกแม้เครื่องตั้งโหมดมืดไว้ "อัตโนมัติ" = ตามเครื่องเหมือนเดิม
(function () {
  if (window.NLP_NO_GATE) return;
  var C = [["", "อัตโนมัติ", "linear-gradient(135deg,#f2f5fb 50%,#0a1126 50%)"], ["white", "ขาว", "#ffffff"], ["cream", "ครีม", "#fbf3df"], ["green", "เขียวอ่อน", "#e6f4e8"],
    ["blue", "ฟ้าอ่อน", "#deeefb"], ["pink", "ชมพูอ่อน", "#fce9ef"], ["dark", "มืด", "#0a1126"]];
  var KEY = "nlp_bg", root = document.documentElement, cur = "", had = root.getAttribute("data-theme");
  try { cur = localStorage.getItem(KEY) || ""; } catch (e) {}
  function apply(id) {
    var c = C.filter(function (x) { return x[0] === id; })[0] || C[0]; cur = c[0];
    root.style.removeProperty("--bg"); root.removeAttribute("data-bg");
    if (!cur) { if (had) root.setAttribute("data-theme", had); else root.removeAttribute("data-theme"); }
    else {
      root.setAttribute("data-theme", cur === "dark" ? "dark" : "light"); root.setAttribute("data-bg", cur);
      if (cur !== "dark") root.style.setProperty("--bg", c[2]);
    }
    Array.prototype.forEach.call(document.querySelectorAll(".bgpick button"), function (b) { b.setAttribute("aria-pressed", b.dataset.bg === cur ? "true" : "false"); });
  }
  var css = document.createElement("style");
  css.textContent = "html[data-bg] body{background:var(--bg)!important}" +
    ".bgpick{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:28px 0 0;font-size:.82rem;color:var(--muted,#5b6982)}" +
    ".bgpick button{width:28px;height:28px;padding:0;border-radius:50%;border:2px solid var(--line,#cdd4e4);cursor:pointer}" +
    ".bgpick button[aria-pressed=true]{border-color:#f5b301;box-shadow:0 0 0 3px #f5b301}" +
    ".bgpick.top{display:none}" +
    "@media (min-width:1000px){.bgpick.top{display:flex;flex-wrap:nowrap;margin:0 0 0 auto;gap:6px}.bgpick.top button{width:22px;height:22px}.bgpick.foot{display:none}}";
  document.head.appendChild(css);
  apply(cur);   // ใส่สีตั้งแต่ก่อนวาดหน้า จะได้ไม่กะพริบ
  function picker(cls) {
    var d = document.createElement("div"); d.className = "bgpick " + cls; d.setAttribute("role", "group"); d.setAttribute("aria-label", "เลือกสีพื้นหลัง");
    d.innerHTML = "<span>สีพื้นหลัง</span>" + C.map(function (c) {
      return '<button type="button" data-bg="' + c[0] + '" title="' + c[1] + '" aria-label="' + c[1] + '" style="background:' + c[2] + '"></button>';
    }).join("");
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      apply(b.dataset.bg); try { localStorage.setItem(KEY, cur); } catch (x) {}
    });
    return d;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var w = document.querySelector("main.wrap"); if (!w) return;
    var bar = document.querySelector(".shx-top, main.wrap > .topbar"); if (bar) bar.appendChild(picker("top"));
    w.insertBefore(picker("foot"), w.querySelector(":scope > .site-copy"));
    apply(cur);
  });
})();

/* เพลง: เปิดแล้วหน้าเว็บจะไปอยู่ใน music.html (ตัวเล่นอยู่ข้างนอก หน้าเนื้อหาอยู่ใน iframe) เปลี่ยนหน้าแล้วเพลงไม่สะดุด */
(function () {
  var VID = "1MKXEnSNEe0", KEY = "nlp_music", HB = "nlp_music_hb";
  var path = location.pathname.split("/").pop() || "index.html";
  if (path === "admin.html") return;
  var inShell = path === "music.html", framed = window.top !== window;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function hbAge() { try { return Date.now() - (parseInt(localStorage.getItem(HB), 10) || 0); } catch (e) { return 1e9; } }
  function cur() { return path + location.search + location.hash; }
  function shellUrl(p) { return "music.html?p=" + encodeURIComponent(p); }
  var st = load(), cbs = [], box = null, fr = null, lastSave = 0, pg = null;
  function fire() { for (var i = 0; i < cbs.length; i++) { try { cbs[i](!!st.on); } catch (e) {} } }

  function css() {
    if (document.getElementById("nlpMusCss")) return;
    var s = document.createElement("style"); s.id = "nlpMusCss";
    s.textContent = "#nlpMus{position:fixed;left:12px;bottom:12px;z-index:2147483000;width:210px;background:#0f1e46;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:6px;box-shadow:0 8px 24px rgba(0,0,0,.35);color:#fff;font-family:inherit}" +
      "#nlpMus .h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 4px 5px;font-size:.8rem;font-weight:600}" +
      "#nlpMus button{font:inherit;font-size:.78rem;font-weight:700;border:0;border-radius:999px;padding:2px 10px;cursor:pointer;background:#f5b301;color:#14213d}" +
      "#nlpMus iframe{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:9px;background:#000}";
    document.head.appendChild(s);
  }
  function openPlayer() {
    if (box) return;
    css();
    box = document.createElement("div"); box.id = "nlpMus";
    box.innerHTML = '<div class="h"><span>🎵 เพลง</span><button type="button">ปิด</button></div>';
    box.querySelector("button").addEventListener("click", function () { setOn(false); });
    fr = document.createElement("iframe");
    fr.title = "เพลง"; fr.allow = "autoplay; encrypted-media; picture-in-picture"; fr.setAttribute("allowfullscreen", "");
    fr.src = "https://www.youtube-nocookie.com/embed/" + VID + "?autoplay=1&rel=0&loop=1&playlist=" + VID + "&enablejsapi=1&start=" + (parseInt(st.t, 10) || 0) + "&origin=" + encodeURIComponent(location.origin);
    fr.addEventListener("load", function () { try { fr.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); } catch (e) {} });
    box.appendChild(fr); document.body.appendChild(box);
  }
  function innerPath() {
    try { var l = pg.contentWindow.location; return (l.pathname.split("/").pop() || "index.html") + l.search + l.hash; } catch (e) { return pg.getAttribute("src") || "index.html"; }
  }
  function setOn(v) {
    st.on = !!v; if (!v) st.t = 0; save(st);
    if (inShell) { if (!v) location.replace(innerPath()); return; }
    if (v && !framed) { location.href = shellUrl(cur()); return; }
    fire();
  }

  window.addEventListener("message", function (e) {
    if (!fr || e.source !== fr.contentWindow) return;
    var d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    if (!d) return;
    if (d.event === "onError" && box && !box.querySelector(".er")) {
      var er = document.createElement("div"); er.className = "er";
      er.style.cssText = "padding:6px 4px 2px;font-size:.78rem;line-height:1.5";
      er.innerHTML = 'เจ้าของวิดีโอไม่เปิดให้เล่นในเว็บอื่น <a style="color:#ffd45e" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + VID + '">เปิดบน YouTube ›</a>';
      box.appendChild(er);
    }
    if (d.event === "infoDelivery" && d.info && typeof d.info.currentTime === "number") {
      var now = Date.now();
      st.t = Math.floor(d.info.currentTime);
      if (now - lastSave > 2500) { lastSave = now; var o = load(); o.t = st.t; save(o); }
    }
  });
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    var o = load();
    if (inShell && !o.on) { location.replace(innerPath()); return; }
    st.on = !!o.on; fire();
  });

  window.NLP_MUSIC = { toggle: function () { setOn(!st.on); }, isOn: function () { return !!st.on; }, onChange: function (f) { cbs.push(f); f(!!st.on); } };

  function initShell() {
    var m = /[?&]p=([^&]*)/.exec(location.search), p = "index.html";
    try { if (m) p = decodeURIComponent(m[1]); } catch (e) {}
    if (!/^[\w\-]+\.html(\?[^#]*)?(#.*)?$/.test(p) || /^music\.html/.test(p)) p = "index.html";
    if (!st.on) { location.replace(p); return; }
    pg = document.getElementById("pg"); pg.src = p;
    function sync() {
      try {
        var l = pg.contentWindow.location;
        history.replaceState(null, "", shellUrl((l.pathname.split("/").pop() || "index.html") + l.search + l.hash));
        if (pg.contentDocument && pg.contentDocument.title) document.title = pg.contentDocument.title;
      } catch (e) {}
    }
    pg.addEventListener("load", function () { sync(); try { pg.contentWindow.addEventListener("hashchange", sync); } catch (e) {} });
    openPlayer();
    function beat() { try { localStorage.setItem(HB, String(Date.now())); } catch (e) {} }
    beat(); setInterval(beat, 2000);
  }
  function init() {
    st = load();
    if (inShell) { initShell(); return; }
    if (st.on && !framed) {
      if (hbAge() < 6000) { fire(); return; }          // ตัวเล่นเปิดอยู่ในแท็บอื่น ไม่เล่นซ้อน
      if (hbAge() < 600000) { location.replace(shellUrl(cur())); return; }
      st.on = false; save(st);                          // ค้างมานาน ถือว่าปิดแล้ว
    }
    fire();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

// ---- แจ้งเตือนกระดาน: ตัวเลขแดงที่เมนู "กระดาน" = กระทู้ใหม่ของคนอื่น + คำตอบใหม่ในกระทู้ที่ตั้งหรือเคยตอบ
// จำรายเครื่องใน localStorage ดูเฉพาะ 20 กระทู้ล่าสุด (เท่ากับหน้าแรกของกระดาน)
window.NLP_BOARD = {
  get: function () { try { var s = JSON.parse(localStorage.getItem("nlp_board_seen")); return s && s.n ? s : null; } catch (e) { return null; } },
  save: function (s) {
    var k = Object.keys(s.n); k.slice(0, Math.max(0, k.length - 100)).forEach(function (x) { delete s.n[x]; });
    try { localStorage.setItem("nlp_board_seen", JSON.stringify(s)); } catch (e) {}
  },
  // จำนวนเรื่องใหม่ของกระทู้หนึ่ง เทียบกับที่เคยเห็น
  fresh: function (s, id, d, me) {
    var at = d.createdAt && d.createdAt.toMillis ? d.createdAt.toMillis() : 0;
    var seen = s.n[id], mine = d.uid === me;
    if (!mine && at > s.at && seen === undefined) return { post: true, replies: 0 };
    if (seen === undefined) seen = mine ? 0 : null;
    return { post: false, replies: seen === null ? 0 : Math.max(0, (d.n || 0) - seen) };
  },
  paint: function (c) {
    // จอเล็ก: เมนูกระดานอยู่ลึก เลยมีปุ่มลอยมุมขวาล่างด้วย
    var f = document.getElementById("nlp-bell");
    if (!c) { if (f) f.remove(); }
    else {
      if (!f) { f = document.createElement("a"); f.id = "nlp-bell"; f.href = "board.html"; document.body.appendChild(f); }
      f.textContent = "💬 กระดานมีเรื่องใหม่ " + (c > 9 ? "9+" : c);
    }
    var a = document.querySelectorAll('a[href="board.html"]:not(#nlp-bell)');
    for (var i = 0; i < a.length; i++) {
      var b = a[i].querySelector(".nlp-badge");
      if (!c) { if (b) b.remove(); continue; }
      if (!b) { b = document.createElement("span"); b.className = "nlp-badge"; a[i].appendChild(b); }
      b.textContent = c > 9 ? "9+" : c; b.setAttribute("aria-label", "มีเรื่องใหม่ " + c);
    }
  }
};
document.addEventListener("DOMContentLoaded", function () {
  if (!SITE.board || !window.NLP || !NLP.ready || /\/board\.html$/.test(location.pathname)) return;
  var st = document.createElement("style");
  st.textContent = ".nlp-badge{display:inline-block;min-width:18px;height:18px;margin-left:6px;padding:0 5px;border-radius:999px;background:#e53935;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;vertical-align:1px}#nlp-bell{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:50;padding:10px 16px;border-radius:999px;background:#e53935;color:#fff;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.3)}@media (min-width:1000px){#nlp-bell{display:none}}";
  document.head.appendChild(st);
  NLP.ready.then(function () {
    var B = window.NLP_BOARD, F = NLP.F, me = NLP.auth.currentUser.uid;
    function show(c) { B.paint(c); setTimeout(function () { B.paint(c); }, 1500); }
    // เก็บผลไว้ 3 นาที เปลี่ยนหน้าไปมาจะได้ไม่อ่านฐานข้อมูลซ้ำ
    try { var k = JSON.parse(sessionStorage.getItem("nlp_board_c")); if (k && Date.now() - k.t < 180000) { show(k.c); return; } } catch (e) {}
    F.getDocs(F.query(F.collection(NLP.db, "board"), F.orderBy("createdAt", "desc"), F.limit(20))).then(function (q) {
      var s = B.get(), c = 0;
      if (!s) {   // ครั้งแรกของเครื่องนี้ เริ่มนับจากตอนนี้
        s = { at: Date.now(), n: {} };
        q.docs.forEach(function (x) { var d = x.data(); if (d.uid === me) s.n[x.id] = d.n || 0; });
        B.save(s);
      } else q.docs.forEach(function (x) { var r = B.fresh(s, x.id, x.data(), me); c += (r.post ? 1 : 0) + r.replies; });
      try { sessionStorage.setItem("nlp_board_c", JSON.stringify({ t: Date.now(), c: c })); } catch (e) {}
      show(c);
    }).catch(function () {});   // ยังไม่วางกฎกระดาน หรือเน็ตหลุด: ไม่ขึ้นตัวเลข
  });
});
