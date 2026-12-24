const DAYS = { 1: ['Ko‘krak + Triceps', '1-kun'], 2: ['Orqa + Biceps', '2-kun'], 3: ['Oyoq + Yelka', '3-kun'], f1: ['Butun tana A: tepa va kenglik', 'A-kun'], f2: ['Butun tana B: o‘rta va qalinlik', 'B-kun'], f3: ['Butun tana C: past va pamp', 'C-kun'] };
const PROGS = { split: ['3 kunlik split', [1, 2, 3]], full: ['Butun tana', ['f1', 'f2', 'f3']] };
// Butun tana: har mushak haftada 3 marta, har kuni boshqa qismiga
const FULL = {
  f1: [['IMG_2297', 'Ko‘krak — tepa qismi', '4×8–10'], ['IMG_1981', 'Orqa — kenglik (qanot)', '4×8–10'], ['IMG_2426', 'Yelka — old qismi', '3×8–10'], ['IMG_1743', 'Son — old qismi', '4×10–12'],
    ['L:Incline_Dumbbell_Curl', 'Biceps — cho‘zish (uzun bosh)', '3×10–12', 'Qiya skamyada gantel bilan biceps'], ['L:Cable_Rope_Overhead_Triceps_Extension', 'Triceps — cho‘zish (uzun bosh)', '3×10–12', 'Arqon bilan bosh ustidan triceps'], ['IMG_1749', 'Boldir', '3×15'], ['IMG_2425', 'Qorin — tepa qismi', '3×15']],
  f2: [['IMG_2296', 'Ko‘krak — o‘rta qismi', '4×6–8'], ['IMG_1985', 'Orqa — o‘rtasi, qalinlik', '4×8–10'], ['IMG_2430', 'Yelka — yon qismi (kenglik)', '4×12–15'], ['L:Romanian_Deadlift', 'Son — orqa qismi', '3×8–10', 'Rumincha o‘lik tortish'],
    ['IMG_2300', 'Biceps — dumaloq shakl (cho‘qqi)', '3×10–12'], ['IMG_1989', 'Triceps — massa', '3×8–10'], ['IMG_1751', 'Son — old qismi, pamp', '3×12–15'], ['L:Hanging_Leg_Raise', 'Qorin — pastki qismi', '3×12', 'Osilib oyoq ko‘tarish']],
  f3: [['L:Dips_-_Chest_Version', 'Ko‘krak — pastki qismi', '3×8–12', 'Brusda ko‘krak uchun otjimaniya'], ['IMG_2299', 'Ko‘krak — pamp (ichki chiziq)', '3×12–15'], ['IMG_1984', 'Orqa — chet va pastki qanot', '4×8–10'], ['IMG_1750', 'Yelka — orqa qismi', '3×12–15'],
    ['L:Hammer_Curls', 'Biceps — pamp va qalinlik', '3×12–15', 'Bolg‘a usulida biceps (hammer)'], ['IMG_1992', 'Triceps — pamp', '3×12–15'], ['IMG_1745', 'Son va dumba', '3×10 har oyoq'], ['IMG_1980', 'Bel', '3×12–15']]
};
const EQ = { machine: 'Trenajyor', cable: 'Blok', barbell: 'Shtanga', dumbbell: 'Gantel', 'body only': 'Vazn bilan', kettlebells: 'Girya', bands: 'Rezina', 'e-z curl bar': 'EZ shtanga', 'medicine ball': 'Med-bol', 'exercise ball': 'Fitbol', 'foam roll': 'Rolik', other: 'Boshqa' };
const MU = { abdominals: 'Qorin', chest: 'Ko‘krak', biceps: 'Biceps', triceps: 'Triceps', shoulders: 'Yelka', quadriceps: 'Son (old)', hamstrings: 'Son (orqa)', calves: 'Boldir', 'middle back': 'Orqa (o‘rta)', lats: 'Orqa (keng)', 'lower back': 'Bel', traps: 'Trapetsiya', forearms: 'Bilak', glutes: 'Dumba', adductors: 'Son (ichki)', abductors: 'Son (tashqi)', neck: 'Bo‘yin' };
const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
const WD = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
const CDN = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/';
const EX = window.EXERCISES, LIB = window.LIB, $ = s => document.querySelector(s);
if (window.ANIM) EX.forEach(e => { if (ANIM[e.id]) e.anim = ANIM[e.id]; else delete e.anim; }); else EX.forEach(e => delete e.anim);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => ymd(new Date());
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const wd = d => (d.getDay() + 6) % 7; // Du=0
let store; try { store = JSON.parse(localStorage.zal2 || '{}'); } catch { store = {}; }
store.log ||= {}; store.extra ||= {}; store.start ||= today();
const save = () => { try { localStorage.zal2 = JSON.stringify(store); } catch {} };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const extra = d => store.extra[d] || (store.extra[d] = []);
const num = v => String(v).replace(',', '.').replace(/[^\d.]/g, '').replace(/^(\d*\.\d*).*$/, '$1');

const libEx = l => ({
  id: 'L:' + l.i, name: l.n, muscle: MU[l.p[0]] || l.p[0] || '', equip: EQ[l.q] || 'Boshqa',
  muscles: [...l.p, ...l.s].map(m => MU[m] || m), en: l.e, lib: l.i,
  demo: [CDN + l.i + '/0.jpg', CDN + l.i + '/1.jpg'], image: CDN + l.i + '/0.jpg', ref: l.n
});
const UZ = Object.fromEntries(Object.values(FULL).flat().filter(x => x[3]).map(x => [x[0], x[3]]));
const getEx = id => id.startsWith('L:') ? (l => l && { ...libEx(l), ...(UZ[id] ? { name: UZ[id] } : {}) })(LIB.find(l => l.i === id.slice(2))) : EX.find(x => x.id === id);
const dkey = v => isNaN(+v) ? v : +v;
const progOf = d => typeof d === 'string' && d[0] === 'f' ? 'full' : 'split';
const dayList = d => [...(FULL[d] ? FULL[d].map(([id, focus, plan, uz]) => { const e = getEx(id); return e && { ...e, focus, plan, ...(uz ? { name: uz } : {}) }; }).filter(Boolean) : EX.filter(e => e.day === d)), ...extra(d).map(i => libEx(LIB.find(l => l.i === i)))];

// ---- tarix ----
const trained = date => { const s = store.log[date]; return !!s && Object.values(s.ex).some(r => r.some(x => x.done)); };
const trainedDates = () => Object.keys(store.log).filter(trained).sort();
const sess = () => store.log[today()] || (store.log[today()] = { day, ex: {} });
function last(id) { // oxirgi marta (bugundan oldin) shu mashqda nechi kg
  const ds = Object.keys(store.log).filter(d => d < today()).sort().reverse();
  for (const d of ds) { const r = store.log[d].ex[id]; if (r && r.some(x => x.done)) return { date: d, sets: r.filter(x => x.done).map(x => ({ kg: x.kg || '', reps: x.reps || '' })) }; }
  return null;
}
const rows = id => {
  const s = sess();
  if (!s.ex[id]) { const l = last(id); s.ex[id] = (l && l.sets.length ? l.sets : [{}, {}, {}]).map(x => ({ kg: x.kg || '', reps: x.reps || '', done: false })); }
  return s.ex[id];
};
const doneN = id => (store.log[today()]?.ex[id] || []).filter(r => r.done).length;
const setsN = id => store.log[today()]?.ex[id]?.length || last(id)?.sets.length || 3;
const setText = a => a.map(x => (x.kg ? x.kg + ' kg' : '—') + (x.reps ? ' × ' + x.reps : '')).join(' · ');
const streak = () => { let n = 0, d = new Date(); if (!trained(ymd(d))) d.setDate(d.getDate() - 1); while (trained(ymd(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
const setsDone = date => Object.values(store.log[date]?.ex || {}).reduce((a, r) => a + r.filter(x => x.done).length, 0);
const weekDates = () => { const n = new Date(), mon = new Date(n.getFullYear(), n.getMonth(), n.getDate() - wd(n)); return [...Array(7)].map((_, i) => ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i))); };
const dots = id => { const n = setsN(id), d = doneN(id); return [...Array(n)].map((_, i) => `<u class="${i < d ? 'on' : ''}"></u>`).join(''); };
const nextDay = () => {
  const t = today(), pd = PROGS[store.prog || 'split'][1];
  if (trained(t) && pd.includes(store.log[t].day)) return store.log[t].day;
  const ds = trainedDates().filter(d => pd.includes(store.log[d].day));
  return ds.length ? pd[(pd.indexOf(store.log[ds[ds.length - 1]].day) + 1) % pd.length] : pd[0];
};

let day = nextDay(), view = 'today', open = null, timer, q = { text: '', eq: 'machine', mu: '', n: 40 };
let cal = { y: new Date().getFullYear(), m: new Date().getMonth(), sel: today() };

const ic = {
  today: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  food: '<svg viewBox="0 0 24 24"><path d="M12 7c-1.5-2-5-2-6.5.5-1.8 3 .2 9 3 11 1.5 1 2.5.5 3.5.5s2 .5 3.5-.5c2.8-2 4.8-8 3-11C17 5 13.500 5 12 7z"/><path d="M12 7c0-2 1-3.500 3-4"/></svg>',
  lib: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>'
};
const nav = () => `<nav>${[['today', 'Bugun'], ['cal', 'Kalendar'], ['food', 'Kaloriya'], ['lib', 'Mashqlar']].map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-v="${k}">${ic[k]}<span>${l}</span></button>`).join('')}</nav>`;
const page = html => { $('#app').innerHTML = html + nav(); };

function weekStrip() {
  const n = new Date(), mon = new Date(n.getFullYear(), n.getMonth(), n.getDate() - wd(n));
  return `<div class="week">${WD.map((w, i) => {
    const d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), k = ymd(d);
    const st = trained(k) ? 'yes' : k < today() && k >= store.start ? 'no' : '';
    return `<button class="wd ${st} ${k === today() ? 'now' : ''}" data-cd="${k}"><small>${w}</small><b>${d.getDate()}</b><i>${st === 'yes' ? '✓' : st === 'no' ? '–' : ''}</i></button>`;
  }).join('')}</div>`;
}

function todayView() {
  const list = dayList(day), full = e => doneN(e.id) >= setsN(e.id) && doneN(e.id) > 0, ok = list.filter(full).length;
  const now = new Date(), st = streak(), nxt = list.find(e => !full(e)) || list[0], wk = weekDates();
  const pct = list.length ? Math.round(ok / list.length * 100) : 0;
  page(`<header><div><small>${now.getDate()} ${MONTHS[now.getMonth()]}</small><h1>Bugun</h1></div>
    <div class="streak ${st ? 'on' : ''}"><span>🔥</span><b>${st}</b><small>kun</small></div></header>
  ${weekStrip()}
  <div class="prog">${Object.entries(PROGS).map(([k, [n]]) => `<button class="${(store.prog || 'split') === k ? 'on' : ''}" data-p="${k}">${n}</button>`).join('')}</div>
  <div class="days">${PROGS[store.prog || 'split'][1].map(d => [d, DAYS[d]]).map(([d, [n, l]]) => `<button class="${d === day ? 'on' : ''}" data-d="${d}"><b>${l}</b><small>${n}</small></button>`).join('')}</div>
  <div class="hero" style="background-image:linear-gradient(180deg,rgba(11,11,15,.15),rgba(11,11,15,.94) 78%),url(${nxt ? nxt.image : ''})">
    <div class="hr"><span class="tag">${DAYS[day][1]}</span><div class="ring" style="--p:${pct}"><span>${pct}%</span></div></div>
    <div><b>${DAYS[day][0]}</b><small>${ok} / ${list.length} mashq · ${list.reduce((a, e) => a + setsN(e.id), 0)} set</small>
    ${nxt ? `<button class="cta" data-id="${nxt.id}">${ok === 0 ? 'Mashqni boshlash' : ok === list.length ? 'Qayta ko‘rish' : 'Davom etish'} <i>→</i></button>` : ''}</div></div>
  <div class="tiles"><div><b>${wk.filter(trained).length}</b><small>bu hafta chiqdim</small></div><div><b>${wk.reduce((a, d) => a + setsDone(d), 0)}</b><small>bu hafta set</small></div><div><b>${trainedDates().length}</b><small>jami kun</small></div></div>
  <h3>Mashqlar</h3>
  ${list.map((e, i) => { const l = last(e.id); return `<button class="block ${full(e) ? 'done' : ''}" data-id="${e.id}"><img src="${e.image}" alt="" loading="lazy"><span><b>${esc(e.name)}</b><small>${e.muscle} · ${esc(e.equip)}</small>${e.focus ? `<i class="fx">${esc(e.focus)} · ${e.plan}</i>` : ''}${l ? `<em>Oxirgi: ${setText(l.sets)}</em>` : ''}<s>${dots(e.id)}</s></span><span class="st">${full(e) ? '✓' : i + 1}</span></button>`; }).join('')}
  <button class="add" data-v="lib">+ Mashq qo‘shish</button>`);
}

function calView() {
  const first = new Date(cal.y, cal.m, 1), days = new Date(cal.y, cal.m + 1, 0).getDate(), pad = wd(first);
  let cells = '<i></i>'.repeat(pad), cnt = 0;
  for (let d = 1; d <= days; d++) {
    const k = ymd(new Date(cal.y, cal.m, d)), y = trained(k), no = !y && k < today() && k >= store.start;
    if (y) cnt++;
    cells += `<button class="c ${y ? 'yes' : no ? 'no' : ''} ${k === today() ? 'now' : ''} ${k === cal.sel ? 'sel' : ''}" data-cd="${k}">${d}</button>`;
  }
  const s = store.log[cal.sel], ys = trained(cal.sel), dd = parse(cal.sel);
  let det;
  if (ys) {
    det = `<h3>${dd.getDate()} ${MONTHS[dd.getMonth()]} — ${DAYS[s.day][0]}</h3>` + Object.entries(s.ex).filter(([, r]) => r.some(x => x.done)).map(([id, r]) => {
      const e = getEx(id); return e ? `<div class="hist"><b>${esc(e.name)}</b><span>${setText(r.filter(x => x.done))}</span></div>` : '';
    }).join('');
  } else {
    const past = cal.sel < today() && cal.sel >= store.start;
    det = `<h3>${dd.getDate()} ${MONTHS[dd.getMonth()]}</h3><p class="mut">${past ? 'Chiqmadim' : cal.sel === today() ? 'Bugun hali mashq yo‘q' : 'Yozuv yo‘q'}</p>`;
  }
  page(`<header><div><small>Mashqlar kalendari</small><h1>Kalendar</h1></div></header>
  <div class="calhead"><button data-m="-1">‹</button><b>${MONTHS[cal.m]} ${cal.y}</b><button data-m="1">›</button></div>
  <div class="cal">${WD.map(w => `<small>${w}</small>`).join('')}${cells}</div>
  <div class="legend"><span class="y">Chiqdim</span><span class="n">Chiqmadim</span></div>
  <div class="stats"><div><b>${cnt}</b><small>shu oyda chiqdim</small></div><div><b>${trainedDates().length}</b><small>jami mashq kuni</small></div><div><b>${streak()}</b><small>ketma-ket</small></div></div>
  <h3>Oxirgi 12 hafta</h3><div class="heat">${heat()}</div>
  <h3>Bu haftadagi setlar</h3><div class="bars">${bars()}</div>
  <div class="detail">${det}</div>`);
}

function heat() {
  const n = new Date(), mon = new Date(n.getFullYear(), n.getMonth(), n.getDate() - wd(n) - 77); let h = '';
  for (let w = 0; w < 12; w++) { h += '<div>'; for (let i = 0; i < 7; i++) { const k = ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + w * 7 + i)); h += `<button class="${trained(k) ? 'y' : k > today() ? 'f' : k >= store.start && k < today() ? 'n' : ''}" data-cd="${k}"></button>`; } h += '</div>'; }
  return h;
}
function bars() {
  const w = weekDates(), v = w.map(setsDone), mx = Math.max(1, ...v);
  return w.map((k, i) => `<div><i style="height:${Math.max(4, v[i] / mx * 100)}%" class="${v[i] ? 'y' : ''}"></i><b>${v[i] || ''}</b><small>${WD[i]}</small></div>`).join('');
}
function filtered() {
  const t = q.text.trim().toLowerCase();
  return LIB.filter(l => (!q.eq || (l.q || 'other') === q.eq) && (!q.mu || l.p.includes(q.mu)) && (!t || l.n.toLowerCase().includes(t)));
}
function libView() {
  const res = filtered(), shown = res.slice(0, q.n);
  page(`<header><div><small>${LIB.length} ta ochiq baza</small><h1>Mashqlar</h1></div></header>
  <input id="q" class="search" placeholder="Qidirish: leg press, lat pulldown…" value="${esc(q.text)}">
  <div class="chips sc"><button class="${!q.eq ? 'on' : ''}" data-eq="">Hammasi</button>${Object.entries(EQ).map(([k, v]) => `<button class="${q.eq === k ? 'on' : ''}" data-eq="${k}">${v}</button>`).join('')}</div>
  <div class="chips sc"><button class="${!q.mu ? 'on' : ''}" data-mu="">Hamma mushak</button>${Object.entries(MU).map(([k, v]) => `<button class="${q.mu === k ? 'on' : ''}" data-mu="${k}">${v}</button>`).join('')}</div>
  <small>${res.length} ta mashq</small>
  <div id="res">${shown.map(l => `<button class="block" data-id="L:${l.i}"><img src="${CDN}${l.i}/0.jpg" alt="" loading="lazy"><span><b>${esc(l.n)}</b><small>${MU[l.p[0]] || ''} · ${EQ[l.q || 'other']}</small></span></button>`).join('')}</div>
  ${res.length > shown.length ? '<button class="add" data-a="more">Yana ko‘rsatish</button>' : ''}`);
}

const render = () => ({ today: todayView, cal: calView, food: foodView, lib: libView }[view])();

function sheet() {
  const e = open && getEx(open), el = $('#sheet');
  const TB = window.Telegram && Telegram.WebApp && Telegram.WebApp.BackButton;
  if (!e) { el.classList.remove('open'); clearInterval(timer); try { TB && TB.hide(); } catch {} return; }
  try { TB && TB.show(); } catch {}
  const isLib = !!e.lib, inDay = isLib && Object.keys(DAYS).find(d => extra(dkey(d)).includes(e.lib));
  const yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(e.name + ' exercise how to');
  el.innerHTML = `<div class="sh"><div class="topbar"><button class="back" data-a="close"><i>‹</i> Orqaga</button><span class="tt">${esc(e.name)}</span></div><h2>${esc(e.name)}</h2>
  <div class="sets" id="sets"></div>
  <div id="media"></div>
  <div class="chips"><span>${esc(e.equip)}</span>${e.muscles.map(m => `<span>${m}</span>`).join('')}</div>
  <a class="yt" href="${yt}" target="_blank" rel="noopener">▶ YouTube’da video ko‘rish</a>
  <h3>Qanday qilinadi</h3>
  ${e.steps ? `<ol>${e.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : `<ol>${e.en.map(s => `<li>${esc(s)}</li>`).join('')}</ol><small>Qadamlar inglizcha (ochiq baza).</small>`}
  ${isLib ? (inDay ? `<button class="add" data-a="rm">Dasturdan olib tashlash (${DAYS[inDay][1]})</button>` : `<div class="seg3">${PROGS[store.prog || 'split'][1].map(d => [d, DAYS[d]]).map(([d, [, l]]) => `<button data-add="${d}">+ ${l}ga</button>`).join('')}</div>`) : ''}
  <p class="src">Animatsiya: free-exercise-db (ochiq, public domain) — «${esc(e.ref)}»</p></div>`;
  el.classList.add('open'); el.scrollTop = 0; media(e); setsView(e);
}


// ---- Kaloriya (server bilan: Telegram initData orqali tasdiqlanadi) ----
const API = 'https://gym.141-148-238-208.sslip.io';
const initData = () => (window.Telegram && Telegram.WebApp && Telegram.WebApp.initData) || '';
const GOALS = { lose: 'Ozmoqchiman', maintain: 'Vaznni saqlash', gain: 'Massa olish' };
const ACTS = ['Asosan o‘tiraman', 'Ko‘p yuraman', 'Jismoniy ishlayman'];
const FOOD_ERR = { 401: 'Sessiya eskirgan. Ilovani yopib, qaytadan oching.', 422: 'Tushunmadim. Ovqat yoki sportni aniqroq yozing yoki rasmga oling.', 429: 'Bugungi limit tugadi. Ertaga davom eting.', 502: 'Hisoblab bo‘lmadi. Birozdan keyin qayta urining.' };
let fd = { st: 'load', me: null, text: '', busy: false, msg: '' }, fp = {};

async function foodApi(path, method = 'GET', body) {
  let r;
  try {
    r = await fetch(API + path, { method, headers: { Authorization: 'tma ' + initData(), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  } catch { throw { code: 0, msg: 'Internet yo‘q yoki server band. Qayta urining.' }; }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: r.status, msg: FOOD_ERR[r.status] || 'Xatolik. Qayta urining.' };
  return j;
}

async function loadFood() {
  if (!initData()) { fd.st = 'notg'; return view === 'food' && foodView(); }
  try { fd.me = await foodApi('/api/me'); fd.st = fd.me.ready ? 'ready' : 'form'; fd.msg = ''; if (!fd.me.ready) fp = { gender: '', goal: '', activity: '', age: '', height: '', weight: '' }; }
  catch (e) { fd.st = 'err'; fd.msg = e.msg; }
  if (view === 'food') foodView();
}

const chips = (key, opts, cur) => `<div class="chips fc">${Object.entries(opts).map(([k, v]) => `<button class="${String(cur) === String(k) ? 'on' : ''}" data-pk="${key}" data-pv="${k}">${v}</button>`).join('')}</div>`;

function foodView() {
  const head = (extra = '') => `<header><div><small>Bugun</small><h1>Kaloriya</h1></div>${extra}</header>`;
  if (fd.st === 'notg') return page(head() + '<div class="detail"><p class="mut">Kaloriya hisobi faqat Telegram ichida ishlaydi. Botdagi “Trening” tugmasi orqali oching.</p></div>');
  if (fd.st === 'load') return page(head() + '<div class="detail"><p class="mut">Yuklanmoqda…</p></div>');
  if (fd.st === 'err') return page(head() + `<div class="detail"><p class="mut">${esc(fd.msg)}</p><button class="add" data-a="fretry">Qayta urinish</button></div>`);
  if (fd.st === 'form') return page(head() + `<div class="detail fform">
    <h3>Maqsad</h3>${chips('goal', GOALS, fp.goal)}
    <h3>Jins</h3>${chips('gender', { male: 'Erkak', female: 'Ayol' }, fp.gender)}
    <h3>Kunlik turmush (sportsiz)</h3>${chips('activity', ACTS, fp.activity)}
    <div class="trio"><label>Yosh<input data-p="age" inputmode="numeric" value="${esc(fp.age)}" placeholder="25"></label>
    <label>Bo‘y, sm<input data-p="height" inputmode="numeric" value="${esc(fp.height)}" placeholder="175"></label>
    <label>Vazn, kg<input data-p="weight" inputmode="decimal" value="${esc(fp.weight)}" placeholder="70"></label></div>
    <button class="cta" data-a="fsave">Normani hisoblash <i>→</i></button>${fd.msg ? `<p class="err">${esc(fd.msg)}</p>` : ''}${fd.me && fd.me.ready ? '<button class="add" data-a="fcancel">Bekor qilish</button>' : ''}</div>`);

  const m = fd.me, allowed = m.norm + m.burned, left = allowed - m.eaten, pct = Math.min(100, Math.round(m.eaten / allowed * 100)), over = left < 0;
  const mac = (n, v) => `<div><b>${Math.round(v)}</b><small>${n}, g</small></div>`;
  page(head('<button class="gear" data-a="fedit" aria-label="Sozlamalar">⚙︎</button>') + `
  <div class="hero fhero"><div class="ring ${over ? 'over' : ''}" style="--p:${pct}"><span>${pct}%</span></div>
    <div><small>${over ? 'Normadan oshdi' : 'Bugun qoldi'}</small><b>${Math.abs(left)} kkal</b>
    <small>${m.eaten} yeyildi · norma ${m.norm}${m.burned ? ' + sport ' + m.burned : ''}</small></div></div>
  <div class="tiles">${mac('Oqsil', m.protein)}${mac('Yog‘', m.fat)}${mac('Uglevod', m.carbs)}</div>
  <div class="fadd"><input id="ftext" placeholder="Nima yedingiz yoki qanday sport? (masalan: 2 ta somsa, choy)" value="${esc(fd.text)}" ${fd.busy ? 'disabled' : ''}>
    <div class="frow"><button class="cam" data-a="fcam" ${fd.busy ? 'disabled' : ''}>📷 Rasm</button><button class="cta sm" data-a="fadd" ${fd.busy ? 'disabled' : ''}>${fd.busy ? 'Hisoblanmoqda…' : 'Qo‘shish'}</button></div>
    <input type="file" id="fimg" accept="image/*" hidden>${fd.msg ? `<p class="err">${esc(fd.msg)}</p>` : ''}</div>
  <h3>Bugungi yozuvlar</h3>
  ${m.entries.length ? m.entries.map(e => `<div class="hist fe"><span><b>${esc(e.title)}</b><small>${e.time} · ${e.kind === 'activity' ? 'sport' : `O ${Math.round(e.protein)} · Y ${Math.round(e.fat)} · U ${Math.round(e.carbs)}`}</small></span><span class="kc ${e.kind}">${e.kind === 'activity' ? '−' : ''}${e.kcal}</span><button class="del" data-a="fdel" data-i="${e.id}" aria-label="O‘chirish">✕</button></div>`).join('') : '<p class="mut">Hali yozuv yo‘q. Ovqatni yozing yoki rasmga oling.</p>'}`);
}

function shrink(file) { // rasmni ~1024 px JPEG'ga siqib, base64 qaytaradi
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const k = Math.min(1, 1024 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', .8).split(',')[1]);
    };
    im.onerror = () => no(new Error('rasm'));
    im.src = url;
  });
}

async function foodAnalyze(image) {
  const text = fd.text.trim();
  if (!text && !image) { fd.msg = 'Avval ovqat yoki sportni yozing yoki rasmga oling.'; return foodView(); }
  fd.busy = true; fd.msg = ''; foodView();
  try {
    await foodApi('/api/analyze', 'POST', { text, ...(image ? { image } : {}) });
    fd.text = ''; fd.me = await foodApi('/api/me');
  } catch (e) { if (e.code === 409) { fd.st = 'form'; fp = { gender: '', goal: '', activity: '', age: '', height: '', weight: '' }; } fd.msg = e.msg; }
  fd.busy = false; foodView();
}

async function foodSave() {
  const p = { gender: fp.gender, goal: fp.goal, activity: +fp.activity, age: +fp.age, height: +fp.height, weight: parseFloat(String(fp.weight).replace(',', '.')) };
  if (!fp.gender || !fp.goal || fp.activity === '' || !(p.age >= 10 && p.age <= 100) || !(p.height >= 100 && p.height <= 250) || !(p.weight >= 25 && p.weight <= 300)) { fd.msg = 'Hamma maydonni to‘ldiring (yosh 10–100, bo‘y 100–250, vazn 25–300).'; return foodView(); }
  try { fd.me = await foodApi('/api/profile', 'POST', p); fd.st = 'ready'; fd.msg = ''; } catch (e) { fd.msg = e.msg; }
  foodView();
}

let rt;
function rest(sec) {
  clearInterval(rt); let el = $('#rest');
  if (!sec) { el && el.remove(); return; }
  if (!el) { document.body.insertAdjacentHTML('beforeend', '<button id="rest" data-a="rest"></button>'); el = $('#rest'); }
  const end = Date.now() + sec * 1000, tick = () => { const l = Math.ceil((end - Date.now()) / 1000); if (l <= 0) { rest(0); try { navigator.vibrate && navigator.vibrate(300); } catch {} return; } el.textContent = `Dam olish ${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}  ✕`; };
  tick(); rt = setInterval(tick, 500);
}
function media(e) {
  clearInterval(timer); const m = $('#media');
  m.className = e.anim ? 'pair' : '';
  m.innerHTML = (e.anim ? `<figure><img class="demo own" src="${e.anim[0]}" alt="${esc(e.name)}"><figcaption>Siz</figcaption></figure>` : '')
    + `<figure><img class="demo" src="${e.demo[0]}" alt="${esc(e.ref)}"><figcaption>Namuna</figcaption></figure>`
    + (e.video ? `<button class="vid" data-a="vid">▶ To‘liq videoni ko‘rish</button>` : '');
  [...e.anim || [], ...e.demo].forEach(u => { new Image().src = u; });
  let i = 0; const ims = [...m.querySelectorAll('img')], srcs = [...(e.anim ? [e.anim] : []), e.demo];
  timer = setInterval(() => { i ^= 1; ims.forEach((im, k) => { im.src = srcs[k][i]; }); }, 900);
}

function setsView(e) {
  const r = rows(e.id), l = last(e.id);
  $('#sets').innerHTML = `<div class="last">${l ? `Oxirgi marta (${parse(l.date).getDate()} ${MONTHS[parse(l.date).getMonth()]}): <b>${setText(l.sets)}</b>` : 'Bu mashq hali bajarilmagan — birinchi marta'}</div>`
    + r.map((x, i) => `<div class="row ${x.done ? 'on' : ''}"><b>${i + 1}</b>
    <div class="step"><button data-a="dn" data-i="${i}">−</button><input type="text" inputmode="decimal" autocomplete="off" placeholder="kg" value="${esc(x.kg)}" data-i="${i}" data-f="kg"><button data-a="up" data-i="${i}">+</button></div>
    <input class="reps" type="text" inputmode="numeric" autocomplete="off" placeholder="takror" value="${esc(x.reps || '')}" data-i="${i}" data-f="reps">
    <button class="ok ${x.done ? 'on' : ''}" data-i="${i}" data-a="ok">✓</button></div>`).join('') + `<button class="add" data-a="add">+ Set qo‘shish</button>`;
}

document.addEventListener('click', ev => {
  const t = ev.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.v) { view = d.v; open = null; sheet(); if (d.v === 'food' && fd.st !== 'ready') { fd.st = initData() ? 'load' : 'notg'; foodView(); loadFood(); } else if (d.v === 'food') { render(); loadFood(); } else render(); window.scrollTo(0, 0); }
  else if (d.pk) { fp[d.pk] = d.pv; foodView(); }
  else if (d.a === 'fsave') foodSave();
  else if (d.a === 'fadd') foodAnalyze();
  else if (d.a === 'fcam') $('#fimg').click();
  else if (d.a === 'fdel') { foodApi('/api/entry/' + d.i, 'DELETE').then(() => foodApi('/api/me')).then(m => { fd.me = m; foodView(); }).catch(e => { fd.msg = e.msg; foodView(); }); }
  else if (d.a === 'fedit') { const p = fd.me.profile; fp = { gender: p.gender, goal: p.goal, activity: String(p.activity), age: String(p.age), height: String(p.height), weight: String(p.weight) }; fd.st = 'form'; foodView(); }
  else if (d.a === 'fcancel') { fd.st = 'ready'; fd.msg = ''; foodView(); }
  else if (d.a === 'fretry') { fd.st = 'load'; foodView(); loadFood(); }
  else if (d.d) { day = dkey(d.d); todayView(); }
  else if (d.p) { store.prog = d.p; save(); day = nextDay(); todayView(); }
  else if (d.a === 'vid') { const e = getEx(open), m = $('#media'); m.insertAdjacentHTML('afterbegin', `<video src="${e.video}" poster="${e.image}" autoplay loop muted playsinline controls></video>`); t.remove(); }
  else if (d.cd) { cal.sel = d.cd; const x = parse(d.cd); cal.y = x.getFullYear(); cal.m = x.getMonth(); view = 'cal'; calView(); }
  else if (d.m) { const x = new Date(cal.y, cal.m + +d.m, 1); cal.y = x.getFullYear(); cal.m = x.getMonth(); calView(); }
  else if (d.a === 'more') { q.n += 40; libView(); }
  else if (d.eq !== undefined) { q.eq = d.eq; q.n = 40; libView(); }
  else if (d.mu !== undefined) { q.mu = d.mu; q.n = 40; libView(); }
  else if (d.id) { open = d.id; sheet(); }
  else if (d.add) { extra(dkey(d.add)).push(getEx(open).lib); save(); sheet(); }
  else if (d.a === 'rm') { const l = getEx(open).lib; Object.keys(DAYS).forEach(k => { const a = extra(dkey(k)), i = a.indexOf(l); if (i >= 0) a.splice(i, 1); }); save(); sheet(); }
  else if (d.a === 'close') closeSheet();
  else if (d.a === 'ok') { const r = rows(open)[+d.i]; r.done = !r.done; sess().day = day; save(); setsView(getEx(open)); r.done ? rest(90) : rest(0); }
  else if (d.a === 'up' || d.a === 'dn') { const r = rows(open)[+d.i], v = Math.max(0, (parseFloat(r.kg) || 0) + (d.a === 'up' ? 2.5 : -2.5)); r.kg = String(v); save(); setsView(getEx(open)); }
  else if (d.a === 'rest') rest(0);
  else if (d.a === 'add') { const r = rows(open), l = r[r.length - 1]; r.push({ kg: l ? l.kg : '', reps: l ? l.reps || '' : '', done: false }); save(); setsView(getEx(open)); }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset.f) { const f = t.dataset.f, v = f === 'reps' ? t.value.replace(/\D/g, '').slice(0, 3) : num(t.value); if (v !== t.value) t.value = v; rows(open)[+t.dataset.i][f] = v; save(); }
  else if (t.id === 'ftext') fd.text = t.value;
  else if (t.dataset.p) fp[t.dataset.p] = t.value;
  else if (t.id === 'q') { q.text = t.value; q.n = 40; const c = t.selectionStart; libView(); const n = $('#q'); n.focus(); n.setSelectionRange(c, c); }
});
document.addEventListener('change', async ev => {
  if (ev.target.id !== 'fimg' || !ev.target.files[0]) return;
  try { await foodAnalyze(await shrink(ev.target.files[0])); } catch { fd.msg = 'Rasmni o‘qib bo‘lmadi.'; foodView(); }
});
document.body.insertAdjacentHTML('beforeend', '<div id="sheet"></div>');
function closeSheet() { if (!open) return; open = null; rest(0); sheet(); render(); }
const tg = window.Telegram && Telegram.WebApp; if (tg) { tg.ready(); tg.expand(); try { tg.BackButton.onClick(closeSheet); } catch {} try { tg.setHeaderColor('#0b0b0f'); tg.setBackgroundColor('#0b0b0f'); } catch {} }
render();
