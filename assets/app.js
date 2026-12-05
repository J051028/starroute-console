/* ========== 基础 ========== */
const $ = id => document.getElementById(id);
const YEAR = 3.155815e7, LY = 3.155815e7;
const pick = a => a[Math.floor(Math.random()*a.length)];
const f2 = n => n.toFixed(2);
const rnd = (a,b) => a + Math.random()*(b-a);

/* 星系站点 */
const PLACES = [
  { id:'earth',   name:'地球 · 同步轨道',     short:'地球',   sub:'太阳系 · 第三行星', ls:0,            x:.40, y:.66 },
  { id:'moon',    name:'月球 · 静海基地',     short:'月球',   sub:'地月系 · 38.4 万公里', ls:1.28,      x:.46, y:.57 },
  { id:'mars',    name:'火星 · 乌托邦平原',   short:'火星',   sub:'太阳系 · 第四行星', ls:762,         x:.28, y:.50 },
  { id:'jupiter', name:'木星 · 木卫二转运站', short:'木星',   sub:'太阳系 · 气态巨行星', ls:2592,      x:.16, y:.40 },
  { id:'kuiper',  name:'柯伊伯带 · 冥王星港', short:'柯伊伯带', sub:'太阳系边缘', ls:19800,            x:.09, y:.25 },
  { id:'proxima', name:'比邻星 b',            short:'比邻星 b', sub:'半人马座 · 4.24 光年', ls:4.24*LY, x:.54, y:.43 },
  { id:'sirius',  name:'天狼星 · 双星港',     short:'天狼星', sub:'大犬座 · 8.6 光年', ls:8.6*LY,      x:.63, y:.31 },
  { id:'vega',    name:'织女星 · 环形站',     short:'织女星', sub:'天琴座 · 25 光年', ls:25*LY,        x:.72, y:.47 },
  { id:'betel',   name:'参宿四 · 红超巨星带', short:'参宿四', sub:'猎户座 · 548 光年', ls:548*LY,      x:.82, y:.62 },
  { id:'gc',      name:'银心 · 人马座 A*',    short:'银心',   sub:'银河系中心 · 2.6 万光年', ls:26000*LY, x:.31, y:.15 },
  { id:'andromeda', name:'仙女座 · 中心泊位', short:'仙女座', sub:'河外星系 · 2.04 万光年', ls:20400*LY, x:.89, y:.18 }
];

/* 探索景点（依附站点，偏移几光秒到几光年） */
const SPOTS = [
  { id:'spot_mare',  host:'moon',      off:0.004, name:'静海一号遗迹',      cat:'遗迹', icon:'◍', rate:4.8, desc:'人类第一座月面基地，气闸仍可开合，夜里能看到旧时代的灯。' },
  { id:'spot_canyon',host:'mars',      off:120,   name:'水手谷观星台',      cat:'奇观', icon:'◒', rate:4.7, desc:'四千米深的峡壁挡住尘暴，是内太阳系最干净的观星窗口。' },
  { id:'spot_europa',host:'jupiter',   off:8,     name:'木卫二冰下海洋',    cat:'自然', icon:'◉', rate:4.9, desc:'钻透十二公里冰盖，海底热泉旁有会发光的群落。' },
  { id:'spot_methane',host:'kuiper',   off:6400,  name:'柯伊伯带漂流站',    cat:'遗迹', icon:'◌', rate:4.4, desc:'废弃的深空补给站，墙上还留着上一批船员的航次表。' },
  { id:'spot_prox',  host:'proxima',   off:.08,   name:'比邻星 b 极光环',   cat:'奇观', icon:'◎', rate:4.9, desc:'潮汐锁定的晨昏线常年挂着绿色极光，落点只有一条窄带。' },
  { id:'spot_sirius',host:'sirius',    off:.4,    name:'天狼星双星观景台',  cat:'奇观', icon:'✦', rate:4.6, desc:'白矮星吸积的弧光每 51 秒扫过一次平台。' },
  { id:'spot_vega',  host:'vega',      off:1.2,   name:'织女星环带矿场',    cat:'工业', icon:'▣', rate:4.1, desc:'环带碎屑里漂着上千台采矿机，能预约进入控制塔。' },
  { id:'spot_betel', host:'betel',     off:14,    name:'红超巨星风帆',      cat:'奇观', icon:'◈', rate:4.8, desc:'乘恒星风帆贴着星冕飞，船体温度会亮成暗红色。' },
  { id:'spot_gc',    host:'gc',        off:2200,  name:'银心吸积盘观测站',  cat:'黑洞', icon:'◯', rate:5.0, desc:'距视界 0.3 光时，时间在这里慢 6%，回程会年轻一点。' },
  { id:'spot_gc2',   host:'gc',        off:5400,  name:'潮汐餐厅 · 人马座', cat:'黑洞', icon:'◐', rate:4.7, desc:'悬在喷流边缘的餐厅，招牌是零重力冷萃。' },
  { id:'spot_and',   host:'andromeda', off:1200,  name:'仙女座中央泊位',    cat:'奇观', icon:'✧', rate:4.9, desc:'河外第一港，泊位灯排成一条 40 光秒长的光带。' },
  { id:'spot_cloud', host:'proxima',   off:2.6,   name:'半人马座尘埃海',    cat:'自然', icon:'❋', rate:4.5, desc:'稀薄尘埃反射星光，整片区域像被雾泡住的银幕。' }
];

const POINTS = {};
PLACES.forEach(p => { POINTS[p.id] = { ...p, type:'place' }; });
SPOTS.forEach((s, i) => {
  const h = POINTS[s.host];
  POINTS[s.id] = { ...s, ls:h.ls + s.off, x:h.x + (i % 2 ? .045 : -.045), y:h.y + (i % 3 === 0 ? -.04 : .045), short:s.name, sub:h.sub, type:'spot', hostName:h.short };
});

const SHIPS = [
  { id:'pilot',   name:'Pilot 自驾',    short:'自驾', sub:'开自己的船，只付燃料与停泊', c:1.2,  k:.35, icon:'◐' },
  { id:'ride',    name:'Ride 叫船',     short:'叫船', sub:'全程有船长，含恒温休眠舱',   c:.6,   k:1.0, icon:'◈' },
  { id:'carpool', name:'Carpool 拼船',  short:'拼船', sub:'同路两人，顺路多停一站',     c:.5,   k:.55, icon:'◍' },
  { id:'transit', name:'Transit 班船',  short:'班船', sub:'星际公交，每 30 分钟一班',   c:.35,  k:.15, icon:'▦' }
];

const EXTRAS = [
  { id:'warp',   name:'虫洞优先放行', pct:.18 },
  { id:'sleep',  name:'恒温休眠舱',   pct:.12 },
  { id:'insure', name:'星域保险',     pct:.06 },
  { id:'cargo',  name:'行李 20 吨',   pct:.04 }
];

const PAYS = [
  { id:'star', name:'微星支付' },
  { id:'credit', name:'星海信用' },
  { id:'anti', name:'反物质储值' }
];

const CATS = ['全部','奇观','遗迹','自然','黑洞','工业'];
const LANES = ['银晕 570 号航道','臂间区 188 号航道','本地泡 859 号航道','猎户臂 293 号航道','英仙臂 617 号航道','外臂 402 号航道'];
const HAZARDS = ['天鹅座 V404 潮汐区','船底座 η 伽马暴区','暗物质湍流带','中子星磁层边缘','奥尔特云碎屑带'];
const STARLABELS = ['参宿四','北极星','天狼星','织女星','M87','仙后座 W','天鹅座 X-1','昴宿六','M31','船底座 η'];
const CAPTAINS = ['东方船长','林间领航员','K·奥尔特','无常押运','白鲸七号','第三舵手'];
const RIDE_NAMES = ['深空号','青冥号','渡鸦号','长夜号','银鲸号','拾光号'];

/* ========== 状态 ========== */
const ST = {
  from:'earth', tos:[], ship:'ride', pay:'star', extras:['sleep'],
  tab:'plan', stage:'plan', cat:'全部',
  credit:884, spent:0, ly:0, wallet:1.24e12,
  history:[], favs:[], home:'earth', work:null,
  voice:true, picking:null, rating:0, total:0, secs:0, price:0
};
const FS = { from:false, to:true, ship:false, extra:false };
const MAPF = { layer:false, traffic:false, reach:false };
let manual = true, soundOn = true, AC = null, token = 0, advResolve = null;

const pointOf = id => POINTS[id];
const shipOf = id => SHIPS.find(s => s.id === id);
const extraPct = () => ST.extras.reduce((s,id) => s + ((EXTRAS.find(e => e.id === id) || {}).pct || 0), 0);

function fmtDist(ls){
  if(!ls || ls <= 0) return '0 光秒';
  if(ls >= LY*1e4) return f2(ls/LY/1e4) + ' 万光年';
  if(ls >= LY*1e3) return Math.round(ls/LY).toLocaleString('en-US') + ' 光年';
  if(ls >= LY*10) return Math.round(ls/LY) + ' 光年';
  if(ls >= LY) return f2(ls/LY) + ' 光年';
  if(ls >= 86400) return f2(ls/86400) + ' 光日';
  if(ls >= 3600) return f2(ls/3600) + ' 光时';
  if(ls >= 60) return f2(ls/60) + ' 光分';
  return f2(ls) + ' 光秒';
}
function fmtTime(s){
  if(!s || s <= 0) return '0 秒';
  if(s >= YEAR*1e4) return f2(s/YEAR/1e4) + ' 万年';
  if(s >= YEAR) return f2(s/YEAR) + ' 年';
  if(s >= YEAR/12) return Math.round(s/(YEAR/12)) + ' 个月';
  if(s >= 86400) return Math.round(s/86400) + ' 天';
  if(s >= 3600) return f2(s/3600) + ' 小时';
  if(s >= 60) return Math.round(s/60) + ' 分钟';
  return Math.max(1, Math.round(s)) + ' 秒';
}
function fmtMoney(v){
  if(v >= 1e12) return f2(v/1e12) + ' 万亿星币';
  if(v >= 1e8) return f2(v/1e8) + ' 亿星币';
  if(v >= 1e4) return f2(v/1e4) + ' 万星币';
  return Math.round(v) + ' 星币';
}
function shortMoney(v){
  return fmtMoney(v).replace(' 星币','').replace(' 万星币','万').replace(' 亿星币','亿').replace(' 万亿星币','万亿');
}

/* ========== 行程计算 ========== */
function legList(){
  const seq = [ST.from, ...ST.tos];
  const out = [];
  for(let i = 0; i < seq.length-1; i++){
    const a = pointOf(seq[i]), b = pointOf(seq[i+1]);
    if(!a || !b) continue;
    out.push({ from:a.id, to:b.id, d:Math.abs(b.ls - a.ls) });
  }
  return out;
}
const totalDist = () => legList().reduce((s,l) => s + l.d, 0);
const totalTime = () => totalDist() / shipOf(ST.ship).c;
const segFare = (d, ship) => 1200 + d/YEAR*4.322e7*shipOf(ship).k;
const totalFare = () => Math.round(legList().reduce((s,l) => s + segFare(l.d, ST.ship), 0) * (1 + extraPct()));

/* 下一班虫洞放行 */
function nextWarpSlot(){
  const d = new Date();
  const h = d.getHours(), m = d.getMinutes();
  const slot = Math.ceil((h*60 + m)/180)*3;
  const nh = slot % 24;
  return String(nh).padStart(2,'0') + ':00';
}

/* ========== 画布 ========== */
const cv = $('map'), ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
let stars = [], nets = [], nebulas = [], samples = [], shipP = 0, shipTarget = 0;
let showRoute = false, warpMode = false;
const COLORS = ['#3fd0d8','#66d18a','#5fa8ff','#9b8cf0','#6fe0d0','#7f9bff'];

function resize(){
  const r = cv.getBoundingClientRect();
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  stars = Array.from({length: Math.min(720, Math.round(W*H/1050))}, () => ({
    x: Math.random()*W, y: Math.random()*H, r: rnd(.3,1.5), a: rnd(.12,.85), ph: Math.random()*6.28
  }));
  nebulas = [
    { x: W*.22, y: H*.22, r: Math.min(W,H)*.55, c1:'rgba(70,110,220,.22)', c2:'rgba(70,110,220,0)' },
    { x: W*.78, y: H*.72, r: Math.min(W,H)*.5,  c1:'rgba(140,80,220,.16)', c2:'rgba(140,80,220,0)' },
    { x: W*.55, y: H*.42, r: Math.min(W,H)*.38, c1:'rgba(40,180,220,.1)',  c2:'rgba(40,180,220,0)' }
  ];
  const deco = PLACES.concat(SPOTS.map(s => POINTS[s.id])).concat(
    Array.from({length: 10}, () => ({ x: rnd(.05,.95), y: rnd(.08,.9), deco:true })));
  nets = [];
  deco.forEach((p,i) => {
    const near = deco.map((q,j) => ({ j, d: Math.hypot((q.x-p.x)*W, (q.y-p.y)*H) }))
      .filter(o => o.j !== i).sort((a,b) => a.d-b.d).slice(0,2);
    near.forEach(o => {
      if(!nets.some(n => (n.a === o.j && n.b === i) || (n.a === i && n.b === o.j)))
        nets.push({ a:i, b:o.j, c:Math.floor(Math.random()*COLORS.length), st:Math.random() < .18 ? 2 : (Math.random() < .4 ? 1 : 0) });
    });
  });
  netsDeco = deco;
  buildSamples();
  try{ drawFrame(performance.now()); }catch(e){}
}
let netsDeco = [];
const ptOf = p => ({ x: p.x*W, y: p.y*H });

function buildSamples(){
  samples = [];
  const seq = [ST.from, ...ST.tos];
  for(let i = 0; i < seq.length-1; i++){
    const A = pointOf(seq[i]), B = pointOf(seq[i+1]);
    if(!A || !B) continue;
    const a = ptOf(A), b = ptOf(B);
    const dx = b.x-a.x, dy = b.y-a.y, len = Math.hypot(dx,dy) || 1;
    const off = Math.min(110, len*.2) * (i % 2 ? -1 : 1);
    const ctrl = { x:(a.x+b.x)/2 - dy/len*off, y:(a.y+b.y)/2 + dx/len*off };
    for(let t = 0; t <= 30; t++){
      const u = 1-t/30;
      samples.push({ x:u*u*a.x + 2*u*(t/30)*ctrl.x + (t/30)*(t/30)*b.x, y:u*u*a.y + 2*u*(t/30)*ctrl.y + (t/30)*(t/30)*b.y });
    }
  }
}
function drawPin(x, y, txt, fill, r){
  r = r || 11;
  ctx.save();
  ctx.shadowColor = fill; ctx.shadowBlur = 16; ctx.fillStyle = fill;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#fff';
  ctx.font = '700 ' + Math.round(r*1.05) + 'px -apple-system,PingFang SC,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y+.5); ctx.restore();
}
function drawLabel(x, y, txt, color, align){
  ctx.save();
  ctx.fillStyle = color; ctx.font = '11px -apple-system,PingFang SC,sans-serif';
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 6;
  ctx.fillText(txt, x, y); ctx.restore();
}

function loop(now){
  drawFrame(now);
  requestAnimationFrame(loop);
}

function drawFrame(now){
  now = now || performance.now();
  ctx.clearRect(0,0,W,H);
  const g = ctx.createRadialGradient(W*.45,H*.3,20,W*.45,H*.3,Math.max(W,H)*.95);
  g.addColorStop(0,'#152242'); g.addColorStop(.5,'#0a1124'); g.addColorStop(1,'#04060d');
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  nebulas.forEach(n => {
    const ng = ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r);
    ng.addColorStop(0,n.c1); ng.addColorStop(1,n.c2);
    ctx.fillStyle = ng; ctx.fillRect(0,0,W,H);
  });

  if(MAPF.layer){
    ctx.save();
    ctx.strokeStyle = 'rgba(120,180,255,.13)'; ctx.lineWidth = 1;
    const cx = W*.45, cy = H*.5;
    for(let i = 1; i <= 5; i++){ ctx.beginPath(); ctx.arc(cx, cy, i*Math.min(W,H)*.11, 0, 6.2832); ctx.stroke(); }
    for(let a = 0; a < 16; a++){
      const ang = a*Math.PI/8;
      ctx.beginPath(); ctx.moveTo(cx,cy);
      ctx.lineTo(cx + Math.cos(ang)*Math.max(W,H), cy + Math.sin(ang)*Math.max(W,H)); ctx.stroke();
    }
    ctx.restore();
  }

  stars.forEach(s => {
    ctx.globalAlpha = s.a * (.6 + .4*Math.sin(now/800 + s.ph));
    ctx.fillStyle = '#dbe6ff';
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
  });
  ctx.globalAlpha = 1;

  nets.forEach(n => {
    const p = netsDeco[n.a], q = netsDeco[n.b];
    if(!p || !q) return;
    const a = ptOf(p), b = ptOf(q);
    if(MAPF.traffic){
      ctx.strokeStyle = n.st === 2 ? '#ff5a52' : (n.st === 1 ? '#f0a24a' : '#4ad48a');
      ctx.globalAlpha = warpMode ? .12 : .45; ctx.lineWidth = n.st === 2 ? 1.6 : 1.1;
    } else {
      ctx.strokeStyle = COLORS[n.c]; ctx.globalAlpha = warpMode ? .1 : .24; ctx.lineWidth = 1;
    }
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
  });
  ctx.globalAlpha = 1;

  if(MAPF.reach && ST.from){
    const P = ptOf(pointOf(ST.from));
    const maxR = Math.min(W,H)*.34;
    [.45,.75,1].forEach((k,i) => {
      const r = maxR*k;
      ctx.save(); ctx.setLineDash([5,7]);
      ctx.strokeStyle = 'rgba(120,205,255,' + (.45 - i*.1) + ')'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(P.x,P.y,r,0,6.2832); ctx.stroke(); ctx.restore();
      const ang = (-46 - i*44)*Math.PI/180;
      drawLabel(P.x + Math.cos(ang)*r + 6, P.y + Math.sin(ang)*r,
        fmtTime(totalDist()*k/shipOf(ST.ship).c) + ' 可达', 'rgba(190,225,255,.85)');
    });
  }

  const seq = [ST.from, ...ST.tos].filter(Boolean);
  if(seq.length > 1 && samples.length){
    ctx.save();
    ctx.strokeStyle = 'rgba(140,190,255,.2)'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); samples.forEach((p,i) => i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y)); ctx.stroke();
    ctx.strokeStyle = 'rgba(169,210,255,.92)'; ctx.lineWidth = 1.8;
    ctx.setLineDash([8,8]); ctx.lineDashOffset = -now/45;
    ctx.beginPath(); samples.forEach((p,i) => i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y)); ctx.stroke();
    ctx.restore();
  }

  seq.forEach((id, i) => {
    const pt = pointOf(id); if(!pt) return;
    const P = ptOf(pt);
    const right = P.x > W - 130;
    const lx = right ? P.x - 15 : P.x + 15;
    const label = pt.type === 'spot' ? pt.name : pt.short;
    if(i === 0){
      drawPin(P.x,P.y,'起','#2fbf6b');
      drawLabel(lx, P.y+1, label, '#c9f7dd', right ? 'right' : 'left');
    } else if(pt.type === 'spot'){
      drawPin(P.x,P.y,'✦','#a35cff',9);
      drawLabel(lx, P.y+1, label, '#e2ccff', right ? 'right' : 'left');
    } else {
      drawPin(P.x,P.y,String(i),'#3f7bd6');
      drawLabel(lx, P.y+1, label, '#bcd6fb', right ? 'right' : 'left');
    }
  });

  if(!ST.tos.length){
    PLACES.forEach(p => {
      if(p.id === ST.from) return;
      const P = ptOf(p);
      const hg = ctx.createRadialGradient(P.x,P.y,0,P.x,P.y,22);
      hg.addColorStop(0,'rgba(150,200,255,.5)'); hg.addColorStop(1,'rgba(120,170,255,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(P.x,P.y,22,0,6.2832); ctx.fill();
      ctx.fillStyle = '#a9c8f0'; ctx.beginPath(); ctx.arc(P.x,P.y,3,0,6.2832); ctx.fill();
      const rr = P.x > W - 130;
      drawLabel(rr ? P.x-9 : P.x+9, P.y, p.short, 'rgba(186,208,238,.9)', rr ? 'right' : 'left');
    });
  }

  if(samples.length){
    shipP += (shipTarget - shipP)*.06;
    const idx = Math.min(samples.length-1, Math.round(shipP*(samples.length-1)));
    const p = samples[idx];
    if(showRoute && p){
      for(let i = 1; i <= 7; i++){
        const q = samples[Math.max(0, idx - i*3)];
        if(!q) continue;
        ctx.globalAlpha = (8-i)/14; ctx.fillStyle = '#8fd0ff';
        ctx.beginPath(); ctx.arc(q.x,q.y,3.6-i*.38,0,6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
      const halo = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,30);
      halo.addColorStop(0,'rgba(200,230,255,.95)');
      halo.addColorStop(.35,'rgba(120,180,255,.45)');
      halo.addColorStop(1,'rgba(90,150,255,0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(p.x,p.y,30,0,6.2832); ctx.fill();
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(-.6);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(0,-8); ctx.lineTo(5.4,6.5); ctx.lineTo(0,3.6); ctx.lineTo(-5.4,6.5); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
}

/* ========== 音效 / 语音 ========== */
function ping(freq, dur, type, vol){
  freq = freq || 880; dur = dur || .12; type = type || 'sine'; vol = vol || .05;
  if(!soundOn) return;
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if(AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, AC.currentTime);
    g.gain.linearRampToValueAtTime(vol, AC.currentTime + .012);
    g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + dur);
    o.connect(g); g.connect(AC.destination);
    o.start(); o.stop(AC.currentTime + dur + .03);
  }catch(e){}
}
function speak(text){
  if(!ST.voice || !('speechSynthesis' in window)) return;
  try{
    const syn = window.speechSynthesis;
    syn.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN'; u.rate = 1.05; u.pitch = .95;
    syn.speak(u);
  }catch(e){}
}

/* ========== 侧栏渲染 ========== */
function setSide(html, sum){
  const b = $('sideBody');
  const top = b.scrollTop;
  b.innerHTML = html;
  b.scrollTop = top;
  $('sumHost').innerHTML = sum || '';
}
function foldCard(key, idx, title, summary, body){
  return `<div class="fold ${FS[key] ? 'on' : ''}" data-fold="${key}">
    <div class="fh"><span class="idx">${idx}</span><span class="nm">${title}</span><span class="sum">${summary}</span><span class="ch">▼</span></div>
    <div class="fb"><div class="in"><div class="pad">${body}</div></div></div>
  </div>`;
}

function renderPicking(){
  const k = ST.picking;
  const title = k === 'work' ? '设置公司地址' : '设置家庭地址';
  const rows = PLACES.map(p => `<div class="pl ${(k === 'work' ? ST.work : ST.home) === p.id ? 'on' : ''}" data-pick="${p.id}">
      <b>${p.short}</b><i>${p.sub}</i></div>`).join('');
  setSide(`<div class="hintline">选一个常用的停泊位，之后可以一键通勤。</div>
    <div class="places">${rows}</div>
    <button class="btn-ghost" id="btnPickCancel" style="margin-top:9px">取消</button>`, '');
}

function renderPlan(){
  const from = pointOf(ST.from);
  const ship = shipOf(ST.ship);

  const fromGrid = PLACES.map(p => `<div class="pl ${p.id === ST.from ? 'on' : ''}" data-from="${p.id}">
      <b>${p.short}</b><i>${p.sub}</i></div>`).join('');

  const seqRows = [ST.from, ...ST.tos].map((id,i) => {
    const pt = pointOf(id);
    const n = i === 0 ? '起' : String(i);
    return `<div class="seqRow">
      <span class="no">${n}</span>
      <span class="nm">${pt.type === 'spot' ? '✦ ' : ''}${pt.short}</span>
      ${i > 0 ? `<button data-up="${i}" ${i === 1 ? 'disabled' : ''}>↑</button>
      <button data-down="${i}" ${i === ST.tos.length ? 'disabled' : ''}>↓</button>
      <button data-del="${i}">×</button>` : ''}
    </div>`;
  }).join('');

  const _legs = legList();
  const _pct = 1 + extraPct();
  const shipGrid = SHIPS.map(s => {
    const pz = _legs.length
      ? fmtMoney(Math.round(_legs.reduce((a,l) => a + segFare(l.d, s.id), 0) * _pct)) + ' · ' + fmtTime(totalDist()/s.c)
      : '选好站点后显示报价';
    return `<div class="sh ${s.id === ST.ship ? 'on' : ''}" data-ship="${s.id}">
      <div class="t"><em>${s.icon}</em>${s.short}<span style="margin-left:auto;font-size:9.5px;color:#8b9ab8">${s.c.toFixed(2)}c</span></div>
      <div class="m">${s.sub}</div>
      <div class="pz">${pz}</div>
    </div>`;
  }).join('');

  const exGrid = EXTRAS.map(e => `<div class="ex ${ST.extras.includes(e.id) ? 'on' : ''}" data-extra="${e.id}">
      <span class="box"></span>${e.name}<span class="pc">+${Math.round(e.pct*100)}%</span></div>`).join('');

  const payRow = PAYS.map(p => `<div class="pay1 ${ST.pay === p.id ? 'on' : ''}" data-pay="${p.id}">${p.name}</div>`).join('');

  const d = totalDist(), price = totalFare(), t = totalTime();
  const names = ST.tos.map(id => pointOf(id).short);
  const shipAll = ST.extras.includes('warp')
    ? `<div class="hintline" style="margin:8px 0 0">虫洞放行：下一班 <b>${nextWarpSlot()}</b>，每 3 小时一批</div>` : '';

  const homeP = ST.home ? pointOf(ST.home) : null;
  const workP = ST.work ? pointOf(ST.work) : null;
  const dHome = homeP ? Math.abs(homeP.ls - from.ls) : 0;
  const dWork = workP ? Math.abs(workP.ls - from.ls) : 0;
  const qHome = homeP ? (dHome < 1 ? '当前所在位置' : fmtDist(dHome) + ' · ' + fmtTime(dHome/ship.c)) : '点右侧「设置」添加';
  const qWork = workP ? (dWork < 1 ? '当前所在位置' : fmtDist(dWork) + ' · ' + fmtTime(dWork/ship.c)) : '点右侧「设置」添加';

  setSide(`
    <div class="quick">
      <div class="qq" data-quick="home">
        <div class="qt"><em>🏠</em>回家</div>
        <div class="qn">${homeP ? homeP.short : '未设置家'}</div>
        <div class="qs">${qHome}</div>
        <span class="cfg" data-set="home">设置</span>
      </div>
      <div class="qq" data-quick="work">
        <div class="qt"><em>🏢</em>上班</div>
        <div class="qn">${workP ? workP.short : '未设置公司'}</div>
        <div class="qs">${qWork}</div>
        <span class="cfg" data-set="work">设置</span>
      </div>
    </div>

    ${foldCard('from', 1, '出发地', from ? from.short : '未选', `<div class="places">${fromGrid}</div>`)}

    ${foldCard('to', 2, '停靠站 · 可多选', names.length ? names.join('、') : '未选', `
      <div class="places">${PLACES.filter(p => p.id !== ST.from).map(p => {
        const i = ST.tos.indexOf(p.id);
        return `<div class="pl ${i >= 0 ? 'on' : ''}" data-to="${p.id}">
          ${i >= 0 ? `<span class="num">${i+1}</span>` : ''}
          <b>${p.short}</b><i>${p.sub}</i></div>`;
      }).join('')}</div>
      <div class="hintline" style="margin:9px 0 0">已选 ${ST.tos.length}/3 · 探索页的景点也能加进来</div>
      <div class="seqList">${seqRows}</div>`)}

    ${foldCard('ship', 3, '出行方式', ship ? ship.short + ' · ' + ship.c.toFixed(2) + 'c' : '未选', `<div class="ships">${shipGrid}</div>`)}

    ${foldCard('extra', 4, '附加服务 · 可多选', ST.extras.length ? ST.extras.length + ' 项 · 加价 ' + Math.round(extraPct()*100) + '%' : '无', `
      <div class="extras">${exGrid}</div>
      ${shipAll}
      <div class="hintline" style="margin:10px 0 6px">支付方式</div>
      <div class="pays" style="margin-bottom:0">${payRow}</div>`)}
  `, `
    <div class="sum">
      <div class="sumline"><span>路线</span><b>${names.length ? names.join(' → ') : '待选择'}</b></div>
      <div class="sumline"><span>总里程</span><b>${d ? fmtDist(d) : '—'}</b></div>
      <div class="sumline"><span>预计用时 · ${ship.short}</span><b>${d ? fmtTime(t) : '—'}</b></div>
      <div class="bigline"><span class="cur">合计</span><b>${d ? shortMoney(price) : '0'}</b><span class="u">星币</span></div>
      <button class="btn-go" id="btnGo" ${ST.tos.length ? '' : 'disabled'}>${ST.tos.length ? '确认出发 · ' + ST.tos.length + ' 站' : '请先选择停靠站'}</button>
    </div>
  `);
  updateHud(from, names, d, t, price);
  $('legTitle').textContent = names.length ? from.short + ' → ' + names.join(' → ') : '星域总览';
  $('legSub').textContent = names.length ? `共 ${names.length} 站 · ${fmtDist(d)} · ${ship.short}` : 'Milky Way · 20,000 光年视野';
}

function updateHud(from, names, d, t, price){
  const card = $('hudCard');
  if(ST.stage !== 'plan' || ST.tab !== 'plan'){ card.classList.remove('on'); return; }
  card.classList.add('on');
  if(!names.length){
    card.innerHTML = `<div class="hk">还没有选择停靠站</div>
      <div class="hr"><b style="font-size:14.5px;color:#c3d5ef">选 1–3 个站点</b></div>
      <div class="hrow"><span>可串联成一条多站接驳</span><b>票价按段累加</b></div>`;
    return;
  }
  card.innerHTML = `<div class="hk">本趟通勤 · ${names.length} 站</div>
    <div class="hr"><b>${fmtDist(d)}</b><span>${fmtTime(t)}</span></div>
    <div class="hrow"><span>票价</span><b>${fmtMoney(price)}</b></div>
    <div class="hrow"><span>方式</span><b>${shipOf(ST.ship).short} · ${shipOf(ST.ship).c.toFixed(2)}c</b></div>`;
}

function renderExplore(){
  $('hudCard').classList.remove('on');
  const list = SPOTS.filter(s => ST.cat === '全部' || s.cat === ST.cat);
  const chips = CATS.map(c => `<div class="chip ${ST.cat === c ? 'on' : ''}" data-cat="${c}">${c}</div>`).join('');
  const cards = list.map(s => {
    const pt = pointOf(s.id);
    const on = ST.tos.includes(s.id);
    const d = Math.abs(pt.ls - pointOf(ST.from).ls);
    return `<div class="spotcard ${on ? 'on' : ''}">
      <div class="spic">${s.icon}</div>
      <div class="spt">
        <div class="spn">${s.name}<span class="rt">★ ${s.rate}</span></div>
        <div class="spd">${s.desc}</div>
        <div class="spm"><span>${pt.hostName} · ${s.cat}</span><span>距出发地 ${fmtDist(d)}</span></div>
      </div>
      <button class="spadd ${on ? 'on' : ''}" data-add="${s.id}">${on ? '已加入' : '加入'}</button>
    </div>`;
  }).join('');

  setSide(`
    <div class="hintline">从星图里挑了 ${SPOTS.length} 个值得停的地方，加入后会自动排进航线。</div>
    <div class="chips">${chips}</div>
    <div style="margin-top:6px">${cards}</div>
  `, '');
}

function renderRoutes(){
  $('hudCard').classList.remove('on');
  const favRows = ST.favs.length ? ST.favs.map((f,i) => `<div class="rec">
      <button class="fav on" data-unfav="${i}">★</button>
      <div class="rt"><div class="r1">${pointOf(f.from).short} → ${f.tos.map(id => pointOf(id).short).join(' → ')}</div>
      <div class="r2">收藏路线 · ${shipOf(f.ship).short} · ${f.tos.length} 站</div></div>
      <button class="ago" data-loadfav="${i}">规划</button>
    </div>`).join('') : `<div class="empty" style="padding:14px">还没有收藏的路线<br>走完后在记录里点 ☆</div>`;

  const histRows = ST.history.length ? ST.history.map((h,i) => `<div class="rec">
      <button class="fav ${h.fav ? 'on' : ''}" data-fav="${i}">${h.fav ? '★' : '☆'}</button>
      <div class="rt"><div class="r1">${pointOf(h.from).short} → ${h.names.join(' → ')}</div>
      <div class="r2">${shipOf(h.ship).short} · ${fmtDist(h.d)} · ${fmtTime(h.t)} · ${fmtMoney(h.price)}</div></div>
      <button class="ago" data-again="${i}">再走</button>
    </div>`).join('') : `<div class="empty">还没有行程记录<br>走完第一趟就会出现在这里</div>`;

  setSide(`
    <div class="secTitle">收藏</div>${favRows}
    <div class="secTitle" style="margin-top:10px">历史行程 · ${ST.history.length} 段</div>${histRows}
  `, `<div class="sum">
      <div class="sumline"><span>信用分</span><b>${ST.credit}</b></div>
      <div class="sumline"><span>累计里程</span><b>${ST.ly > 0 ? f2(ST.ly) + ' 光年' : '0 光年'}</b></div>
      <div class="sumline" style="margin-bottom:0"><span>累计支出</span><b>${ST.spent > 0 ? fmtMoney(ST.spent) : '0 星币'}</b></div>
      <button class="btn-go" id="btnNew" style="margin-top:10px">规划新行程</button>
    </div>`);
}

function renderMe(){
  $('hudCard').classList.remove('on');
  const sw = (on, act) => `<div class="sw ${on ? 'on' : ''}" data-sw="${act}"></div>`;
  setSide(`
    <div class="meCard">
      <div class="nm">星海通勤 · 银卡会员</div>
      <div class="sb">信用分 ${ST.credit} · 全星系免押通道</div>
      <div class="kv">
        <div>累计里程<b>${ST.ly > 0 ? f2(ST.ly) + ' ly' : '0 ly'}</b></div>
        <div>累计支出<b>${ST.spent > 0 ? shortMoney(ST.spent) : '0'}</b></div>
        <div>行程<b>${ST.history.length} 段</b></div>
      </div>
    </div>

    <div class="wallet">
      <div><div class="wl">钱包余额</div><div class="wv">${fmtMoney(ST.wallet)}</div></div>
      <button data-act="topup">充值</button>
    </div>

    <div class="secTitle" style="margin-top:10px">偏好</div>
    <div class="meRow"><span class="ml">家庭地址</span><span class="mv">${ST.home ? pointOf(ST.home).short : '未设置'}</span><button class="btn-ghost" style="width:auto;margin:0;padding:5px 9px" data-set="home">改</button></div>
    <div class="meRow"><span class="ml">公司地址</span><span class="mv">${ST.work ? pointOf(ST.work).short : '未设置'}</span><button class="btn-ghost" style="width:auto;margin:0;padding:5px 9px" data-set="work">改</button></div>
    <div class="meRow"><span class="ml">默认出行方式</span><span class="mv">${shipOf(ST.ship).name}</span></div>
    <div class="meRow"><span class="ml">逐段语音导航</span>${sw(ST.voice,'voice')}</div>
    <div class="meRow"><span class="ml">音效</span>${sw(soundOn,'sound')}</div>
    <div class="meRow"><span class="ml">手动推进每一段</span>${sw(manual,'manual')}</div>

    <div class="secTitle" style="margin-top:10px">关于</div>
    <div class="meRow"><span class="ml">版本</span><span class="mv">StarRouteX · v1.4 大页版</span></div>
    <div class="meRow"><span class="ml">数据说明</span><span class="mv">按真实天文距离换算</span></div>
    <button class="btn-ghost" data-act="feedback" style="margin-top:4px">意见反馈</button>
  `, '');
}

/* ========== 阶段 ========== */
function setStage(stage){
  ST.stage = stage;
  const full = stage === 'nav' || stage === 'done';
  $('main').classList.toggle('full', full);
  $('drive').classList.toggle('on', stage === 'nav');
  $('logs').classList.toggle('on', stage === 'nav');
  if(stage !== 'plan') $('hudCard').classList.remove('on');
  if(full){ resize(); setTimeout(resize, 60); setTimeout(resize, 260); }
  else { resize(); setTimeout(resize, 60); }
}
function addLog(txt){
  const box = $('logs');
  const d = new Date();
  const tm = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  const el = document.createElement('div');
  el.className = 'lg';
  el.innerHTML = `<b>${tm}</b>${txt}`;
  box.prepend(el);
  while(box.children.length > 6) box.lastChild.remove();
}
function renderSearch(){
  setSide(`<div class="sum" style="position:static">
    <div class="searchbox"><div class="spin"></div>
      <div><div style="font-size:13.5px;font-weight:700">${ST.ship === 'pilot' ? '正在启动你的飞船' : (ST.ship === 'transit' ? '正在查询班次' : '正在呼叫飞船')}</div>
      <div style="font-size:10.5px;color:#8b9ab8;margin-top:3px">${ST.tos.length} 个停靠站 · ${fmtMoney(ST.price)} 已授权</div></div></div>
    <div class="sbar"><i></i></div>
  </div>
  <div class="hintline" style="margin-top:9px">正在锁定航道与泊位，通常 10 秒内应答。</div>`, '');
  setTimeout(() => { const b = document.querySelector('.sbar i'); if(b) b.style.width = '72%'; }, 700);
}

/* ========== 出行 ========== */
const wait = ms => new Promise(r => setTimeout(r, ms));
const DIR = { up:'M12 20V5M12 5l-6 6M12 5l6 6', left:'M20 12H5M5 12l6-6M5 12l6 6', right:'M4 12h15M19 12l-6-6M19 12l-6 6' };

function startTrip(){
  token++;
  const tk = token;
  ST.price = totalFare();
  ST.total = totalDist();
  ST.secs = totalTime();
  const legs = legList();

  setStage('search');
  renderSearch();
  ping(660,.1,'sine',.04);

  wait(2400).then(() => {
    if(tk !== token) return;
    setStage('nav');
    showRoute = true; shipP = 0; shipTarget = 0;
    $('logs').innerHTML = '';
    $('arrive').classList.remove('on');
    $('legTitle').textContent = pointOf(ST.from).short + ' → ' + ST.tos.map(id => pointOf(id).short).join(' → ');
    $('legSub').textContent = `共 ${ST.tos.length} 站 · ${fmtDist(ST.total)} · ${shipOf(ST.ship).short}`;
    $('goNext').disabled = true;
    $('goNext').classList.remove('wait');
    $('goNext').textContent = manual ? '航行中' : '自动航行中';
    addLog(`已接单 · ${shipOf(ST.ship).short} · ${pick(CAPTAINS)}`);
    speak(`已接单，${ST.tos.length} 站行程，全程 ${fmtDist(ST.total)}`);
    runLegs(tk, legs);
  });
}

async function runLegs(tk, legs){
  const total = legs.reduce((s,l) => s + l.d, 0);
  let traveled = 0;

  for(let li = 0; li < legs.length; li++){
    const leg = legs[li];
    const A = pointOf(leg.from), B = pointOf(leg.to);
    const lane1 = pick(LANES), lane2 = pick(LANES), hz = pick(HAZARDS);
    const steps = [];

    steps.push({ p:.28, text:`驶离${A.short}，沿${lane1}加速`, dir:'up' });
    if(ST.extras.includes('warp') && leg.d > LY*.5){
      steps.push({ warp:true, p:.52, text:`进入虫洞，穿越至${B.short}外围` });
    } else if(leg.d > LY*.5){
      steps.push({ p:.55, text:`靠${Math.random() < .5 ? '左' : '右'}，进入${lane2}`, dir:'left', warn:Math.random() < .6 ? `深空预警 · ${hz}` : '' });
    } else {
      steps.push({ p:.55, text:`靠${Math.random() < .5 ? '左' : '右'}，进入${lane2}`, dir:'right' });
    }
    steps.push({ p:.84, text:`越过${B.short}外层，准备靠泊`, dir:'up' });
    steps.push({ p:1, text:`抵达 ${B.name}`, dir:'up', last:true });

    for(let si = 0; si < steps.length; si++){
      if(tk !== token) return;
      const st = steps[si];
      const legStart = traveled;
      const targetRemain = total - (legStart + leg.d*st.p);

      $('dStop').textContent = `第 ${li+1}/${legs.length} 段 · ${si+1}/${steps.length} 步`;
      $('dText').textContent = st.text;
      $('dirIcon').innerHTML = `<path d="${DIR[st.dir || 'up']}"/>`;
      $('dDist').textContent = st.last ? '即将靠泊' : fmtDist(leg.d*st.p) + '后';

      if(st.warp){
        warpMode = true;
        $('mapwrap').style.boxShadow = 'inset 0 0 140px rgba(140,90,255,.55)';
        ping(300,.5,'sawtooth',.03);
        addLog(`虫洞穿越中 · 出口锚点 ${B.short}`);
        speak('进入虫洞');
        await wait(1500);
        if(tk !== token) return;
        warpMode = false;
        $('mapwrap').style.boxShadow = '';
      }
      if(st.warn){ addLog(st.warn); ping(420,.16,'square',.035); }
      else ping(920,.07,'triangle',.035);
      if(!st.warp){ addLog(st.text); speak(st.text); }

      const from = $('dProg').style.width ? parseFloat($('dProg').style.width) : 0;
      const to = Math.min(100, (legStart + leg.d*st.p)/total*100);
      const t0 = performance.now(), dur = st.last ? 2200 : 2600;
      shipTarget = Math.min(1, (legStart + leg.d*st.p)/total);

      await new Promise(res => {
        const iv = setInterval(() => {
          if(tk !== token){ clearInterval(iv); return res(); }
          const k = Math.min((performance.now() - t0)/dur, 1);
          const e = 1 - Math.pow(1-k, 2.2);
          const cur = total - (legStart + leg.d*st.p*e);
          $('dRemain').textContent = fmtDist(cur);
          $('dEta').textContent = fmtTime(cur/shipOf(ST.ship).c);
          $('dProg').style.width = (from + (to-from)*e) + '%';
          if(k >= 1){ clearInterval(iv); res(); }
        }, 40);
      });
      if(tk !== token) return;
      traveled = legStart + leg.d*st.p;

      if(!st.last){
        const ok = await gate(tk);
        if(!ok) return;
      }
    }
  }

  $('dRemain').textContent = '0 光秒';
  $('dEta').textContent = '0 秒';
  $('dProg').style.width = '100%';
  setTimeout(() => { if(tk === token) arrive(tk); }, 500);
}

async function gate(tk){
  if(!manual || tk !== token) return tk === token;
  const btn = $('goNext');
  btn.disabled = false;
  btn.classList.add('wait');
  btn.textContent = '继续 ›';
  await new Promise(res => {
    let done = false, h = null;
    const fin = () => { if(done) return; done = true; if(h) clearInterval(h); res(); };
    advResolve = fin;
    h = setInterval(() => { if(tk !== token) fin(); }, 500);
  });
  if(tk !== token) return false;
  btn.classList.remove('wait');
  btn.disabled = true;
  btn.textContent = manual ? '航行中' : '自动航行中';
  ping(1000,.07,'sine',.04);
  return true;
}

function drawArrStars(n){
  $('arvStars').innerHTML = [1,2,3,4,5].map(i => `<b class="${i <= n ? 'on' : ''}" data-star="${i}">★</b>`).join('');
}

function arrive(tk){
  setStage('done');
  showRoute = false;
  $('logs').classList.remove('on');
  $('drive').classList.remove('on');
  const names = ST.tos.map(id => pointOf(id).short);
  $('arvSub').textContent = pointOf(ST.from).short + ' → ' + names.join(' → ');
  $('arvDist').textContent = fmtDist(ST.total);
  $('arvTime').textContent = fmtTime(ST.secs);
  $('arvPay').textContent = fmtMoney(ST.price);
  drawArrStars(0);
  $('arvTip').textContent = '给这趟通勤打个分';
  $('arrive').classList.add('on');
  document.querySelector('.mapwrap').classList.add('done');

  ST.ly += ST.total/YEAR;
  ST.spent += ST.price;
  ST.wallet = Math.max(0, ST.wallet - ST.price);
  ST.credit += 1;
  ST.history.unshift({ from:ST.from, tos:[...ST.tos], names, ship:ST.ship, d:ST.total, t:ST.secs, price:ST.price, fav:false });

  ping(784,.14,'sine',.05);
  speak(`已抵达${names[names.length-1]}`);
  setTimeout(() => { if(ST.stage === 'done') ping(1046,.3,'sine',.045); }, 160);
}

/* ========== 交互 ========== */
document.addEventListener('click', e => {
  const t = e.target;

  const fold = t.closest('[data-fold]');
  if(fold && fold.querySelector('.fh').contains(t)){
    const k = fold.dataset.fold;
    FS[k] = !FS[k];
    fold.classList.toggle('on', FS[k]);
    return;
  }

  const tb = t.closest('[data-tab]');
  if(tb){
    ST.tab = tb.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach(el => el.classList.toggle('on', el === tb));
    if(ST.tab === 'plan') renderPlan();
    else if(ST.tab === 'explore') renderExplore();
    else if(ST.tab === 'routes') renderRoutes();
    else renderMe();
    if(ST.tab !== 'plan') $('hudCard').classList.remove('on');
    return;
  }

  const m = t.closest('[data-map]');
  if(m){
    const k = m.dataset.map;
    MAPF[k] = !MAPF[k];
    m.classList.toggle('on', MAPF[k]);
    if(k === 'traffic') addLog(MAPF.traffic ? '路况已开启 · 2 处航道拥堵' : '路况已关闭');
    if(k === 'reach') addLog(MAPF.reach ? '可达范围已按「' + shipOf(ST.ship).short + '」重算' : '可达范围已关闭');
    return;
  }

  if(t.closest('#btnPickCancel')){ ST.picking = null; renderPlan(); return; }
  const pk = t.closest('[data-pick]');
  if(pk){
    if(ST.picking === 'work') ST.work = pk.dataset.pick; else ST.home = pk.dataset.pick;
    ST.picking = null; renderPlan(); ping(880,.07,'sine',.035);
    return;
  }
  const setBtn = t.closest('[data-set]');
  if(setBtn){
    e.stopPropagation();
    ST.picking = setBtn.dataset.set;
    renderPicking();
    return;
  }

  const quick = t.closest('[data-quick]');
  if(quick){
    if(t.closest('[data-set]')) return;
    const dest = quick.dataset.quick === 'home' ? ST.home : ST.work;
    if(!dest){
      ST.picking = quick.dataset.quick;
      renderPicking();
      return;
    }
    if(dest === ST.from){ addLog('出发地已经是这里了'); return; }
    ST.tos = [dest];
    buildSamples(); renderPlan();
    addLog('已按常用地址生成行程');
    speak('已生成行程，确认即可出发');
    return;
  }

  const fr = t.closest('[data-from]');
  if(fr){
    ST.from = fr.dataset.from;
    ST.tos = ST.tos.filter(id => id !== ST.from);
    buildSamples(); renderPlan(); return;
  }

  const to = t.closest('[data-to]');
  if(to){
    const id = to.dataset.to;
    const i = ST.tos.indexOf(id);
    if(i >= 0) ST.tos.splice(i,1);
    else {
      if(ST.tos.length >= 3){ addLog('最多 3 个停靠站，先取消一个再选'); return; }
      ST.tos.push(id);
    }
    buildSamples(); renderPlan(); ping(900,.06,'sine',.035);
    return;
  }

  const add = t.closest('[data-add]');
  if(add){
    const id = add.dataset.add;
    const i = ST.tos.indexOf(id);
    if(i >= 0) ST.tos.splice(i,1);
    else {
      if(ST.tos.length >= 3){ addLog('最多 3 个停靠站，先去行程里取消一个'); return; }
      ST.tos.push(id);
    }
    buildSamples(); renderExplore(); ping(900,.06,'sine',.035);
    return;
  }

  const up = t.closest('[data-up]');
  if(up){
    const i = +up.dataset.up;
    if(i > 1){ const a = ST.tos[i-2]; ST.tos[i-2] = ST.tos[i-1]; ST.tos[i-1] = a; buildSamples(); renderPlan(); }
    return;
  }
  const down = t.closest('[data-down]');
  if(down){
    const i = +down.dataset.down;
    if(i < ST.tos.length){ const a = ST.tos[i]; ST.tos[i] = ST.tos[i-1]; ST.tos[i-1] = a; buildSamples(); renderPlan(); }
    return;
  }
  const del = t.closest('[data-del]');
  if(del){
    ST.tos.splice(+del.dataset.del - 1, 1);
    buildSamples(); renderPlan();
    return;
  }

  const sh = t.closest('[data-ship]');
  if(sh){ ST.ship = sh.dataset.ship; renderPlan(); ping(860,.07,'sine',.035); return; }

  const ex = t.closest('[data-extra]');
  if(ex){
    const id = ex.dataset.extra, i = ST.extras.indexOf(id);
    if(i >= 0) ST.extras.splice(i,1); else ST.extras.push(id);
    renderPlan(); ping(820,.06,'sine',.03);
    return;
  }

  const py = t.closest('[data-pay]');
  if(py){ ST.pay = py.dataset.pay; renderPlan(); return; }

  const cat = t.closest('[data-cat]');
  if(cat){ ST.cat = cat.dataset.cat; renderExplore(); return; }

  if(t.closest('#btnGo')){ if(ST.tos.length) startTrip(); return; }

  if(t.closest('#goNext')){
    if(advResolve){ const r = advResolve; advResolve = null; r(); }
    return;
  }

  const star = t.closest('[data-star]');
  if(star){
    const n = +star.dataset.star;
    drawArrStars(n);
    $('arvTip').textContent = n >= 4 ? '感谢评价 · 星海信用 +1' : '已记录你的反馈';
    ping(880 + n*60,.1,'sine',.045);
    return;
  }

  if(t.closest('#arvAgain')){
    $('arrive').classList.remove('on');
    document.querySelector('.mapwrap').classList.remove('done');
    setStage('plan');
    ST.tos = [];
    buildSamples();
    $('legTitle').textContent = '星域总览';
    $('legSub').textContent = 'Milky Way · 20,000 光年视野';
    renderPlan();
    return;
  }

  if(t.closest('#arvHome')){
    $('arrive').classList.remove('on');
    document.querySelector('.mapwrap').classList.remove('done');
    setStage('plan');
    showRoute = false;
    buildSamples();
    $('legTitle').textContent = '星域总览';
    $('legSub').textContent = 'Milky Way · 20,000 光年视野';
    renderPlan();
    return;
  }

  if(t.closest('#btnNew')){
    ST.tab = 'plan';
    document.querySelectorAll('[data-tab]').forEach(el => el.classList.toggle('on', el.dataset.tab === 'plan'));
    renderPlan();
    return;
  }

  const ag = t.closest('[data-again]');
  if(ag){
    const h = ST.history[+ag.dataset.again];
    if(h){
      ST.from = h.from; ST.tos = [...h.tos]; ST.ship = h.ship;
      ST.tab = 'plan';
      document.querySelectorAll('[data-tab]').forEach(el => el.classList.toggle('on', el.dataset.tab === 'plan'));
      buildSamples(); renderPlan();
    }
    return;
  }

  const fav = t.closest('[data-fav]');
  if(fav){
    const i = +fav.dataset.fav, h = ST.history[i];
    if(!h) return;
    h.fav = !h.fav;
    if(h.fav) ST.favs.unshift({ from:h.from, tos:[...h.tos], ship:h.ship });
    else ST.favs = ST.favs.filter(f => !(f.from === h.from && f.tos.join() === h.tos.join()));
    renderRoutes(); ping(920,.08,'sine',.04);
    return;
  }
  const unfav = t.closest('[data-unfav]');
  if(unfav){
    ST.favs.splice(+unfav.dataset.unfav, 1);
    renderRoutes();
    return;
  }
  const lf = t.closest('[data-loadfav]');
  if(lf){
    const f = ST.favs[+lf.dataset.loadfav];
    if(f){
      ST.from = f.from; ST.tos = [...f.tos]; ST.ship = f.ship;
      ST.tab = 'plan';
      document.querySelectorAll('[data-tab]').forEach(el => el.classList.toggle('on', el.dataset.tab === 'plan'));
      buildSamples(); renderPlan();
    }
    return;
  }

  const swEl = t.closest('[data-sw]');
  if(swEl){
    const k = swEl.dataset.sw;
    if(k === 'voice'){ ST.voice = !ST.voice; $('btnVoice').classList.toggle('on', ST.voice); $('btnVoice').textContent = ST.voice ? '🔊 语音' : '🔇 静音'; if(ST.voice) speak('语音导航已开启'); }
    if(k === 'sound'){ soundOn = !soundOn; $('btnSound').classList.toggle('on', soundOn); $('btnSound').textContent = soundOn ? '♪ 音效' : '♪ 静音'; if(soundOn) ping(880,.1,'sine',.05); }
    if(k === 'manual'){ manual = !manual; $('btnManual').classList.toggle('on', manual); $('btnManual').textContent = manual ? '✋ 手动' : '▶ 自动'; if(!manual && advResolve){ const r = advResolve; advResolve = null; r(); } }
    renderMe();
    return;
  }

  const act = t.closest('[data-act]');
  if(act){
    const a = act.dataset.act;
    if(a === 'topup'){ ST.wallet += 1e12; addLog('充值 1 万亿星币已到账'); renderMe(); }
    else if(a === 'feedback'){ addLog('反馈已记录：thanks@starroux.demo'); }
    return;
  }
});

$('btnVoice').addEventListener('click', () => {
  ST.voice = !ST.voice;
  $('btnVoice').classList.toggle('on', ST.voice);
  $('btnVoice').textContent = ST.voice ? '🔊 语音' : '🔇 静音';
  if(ST.voice) speak('语音导航已开启');
});
$('btnManual').addEventListener('click', () => {
  manual = !manual;
  $('btnManual').classList.toggle('on', manual);
  $('btnManual').textContent = manual ? '✋ 手动' : '▶ 自动';
  if(!manual && advResolve){ const r = advResolve; advResolve = null; r(); }
});
$('btnSound').addEventListener('click', () => {
  soundOn = !soundOn;
  $('btnSound').classList.toggle('on', soundOn);
  $('btnSound').textContent = soundOn ? '♪ 音效' : '♪ 静音';
  if(soundOn) ping(880,.1,'sine',.05);
});

document.addEventListener('keydown', e => {
  if(e.code === 'Space' && ST.stage === 'nav' && advResolve){
    e.preventDefault();
    const r = advResolve; advResolve = null; r();
  }
});

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(loop);
renderPlan();
