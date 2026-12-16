// Tool page chrome + helpers. Expects <html data-root="../"> and <body data-k="tool-key">
(() => {
const { href, icon, store, toast, handoff, palette, t, name, desc, cat, lang } = AT;
const k = document.body.dataset.k;
const T = TOOLS.find(x => x.k == k);
const main = document.querySelector('.tool');
const root = document.documentElement.dataset.root || '../';
const home = root + (AT.file ? 'index.html' : '');
const legal = p => root + 'legal/' + p + '/' + (AT.file ? 'index.html' : '');
main.classList.add('shell');

// header + scroll line
const pl = document.createElement('div'); pl.className = 'progressline';
document.body.prepend(pl, AT.header(home, T && T.c));
const prog = () => { const h = document.documentElement.scrollHeight - innerHeight; pl.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%' };
addEventListener('scroll', prog, { passive: true }); prog();

// head
if (T) {
  document.body.dataset.c = T.c;
  if (lang == 'tr') document.title = name(T) + ' · Argun Tools';
  const h = document.createElement('div'); h.className = 'head'; h.setAttribute('translate', 'no');
  h.dataset.c = T.c;
  const TIP = { Image: ['Drop a picture — I’ll take it from here.', 'Bir resim bırak, gerisini ben hallederim.'], PDF: ['PDFs? Easy. One page at a time.', 'PDF mi? Kolay, sayfa sayfa hallederiz.'], Design: ['Let’s play with colours!', 'Hadi renklerle oynayalım!'], Text: ['Write away — I’ll count the letters.', 'Sen yaz, harfleri ben sayarım.'], Developer: ['Code? I’ve got one eye on it. 👁️', 'Kod mu? Bir gözüm üstünde. 👁️'], Calculators: ['Numbers are my thing.', 'Hesap kitap bende.'], Everyday: ['Small helpers for every day.', 'Her gün için küçük yardımcılar.'] };
  const LINE = {
    background: ['Drop a photo — I’ll make the background vanish. Poof!', 'Fotoğrafı bırak, arka planı yok ederim. Puf!'],
    vectorize: ['Pixels in, crisp curves out.', 'Pikselleri ver, sana jilet gibi çizgiler vereyim.'],
    compress: ['Let’s put your photos on a diet.', 'Fotoğraflarını biraz diyete sokalım.'],
    heic: ['iPhone photo? I speak HEIC.', 'iPhone fotoğrafı mı? HEIC’ten anlarım.'],
    crop: ['Snip snip. Show me what to keep.', 'Makas bende. Neresi kalsın, göster.'],
    adjust: ['A little more contrast? Trust my eye.', 'Biraz daha kontrast? Gözüme güven.'],
    scan: ['Wrinkled paper? I’ll flatten it out.', 'Buruşuk kâğıt mı? Dümdüz ederim.'],
    ocr: ['I read everything. With one eye.', 'Her şeyi okurum. Hem de tek gözle.'],
    redact: ['Secrets? I didn’t see a thing. 🙈', 'Gizli bilgi mi? Ben bir şey görmedim. 🙈'],
    watermark: ['Sign it so nobody steals it.', 'Damganı vur, kimse çalmasın.'],
    frame: ['Let’s give that screenshot a nice outfit.', 'Ekran görüntüne şık bir kıyafet giydirelim.'],
    caption: ['Make it funny. I’ll laugh, promise.', 'Komik bir şey yaz, söz güleceğim.'],
    collage: ['Many photos, one frame. Let’s arrange.', 'Bir sürü foto, tek kare. Dizelim.'],
    exif: ['Photos remember more than you think.', 'Fotoğraflar sandığından fazlasını hatırlar.'],
    qr: ['Type a link, I’ll draw the squares.', 'Linki yaz, kareleri ben çizerim.'],
    'qr-scan': ['Show me the code, I’ll tell you the secret.', 'Kodu göster, sırrını söyleyeyim.'],
    barcode: ['Stripes of all sizes, coming up.', 'Her boydan çizgi, geliyor.'],
    eyedropper: ['Which colour caught your eye?', 'Hangi renk gözüne takıldı?'],
    'svg-png': ['Vectors to pixels, any size you like.', 'Vektörden piksele, istediğin boyda.'],
    ascii: ['Pictures made of letters. Retro!', 'Harflerden resim. Tam retro!'],
    placeholder: ['Empty box needed? I’ve got plenty.', 'Boş kutu mu lazım? Bende çok var.'],
    signature: ['Your best signature, please.', 'En havalı imzanı at bakalım.'],
    pdf: ['Give me the pieces, I’ll make one PDF.', 'Parçaları ver, tek PDF yapayım.'],
    'pdf-images': ['Every page becomes a picture.', 'Her sayfa bir resim olacak.'],
    'pdf-split': ['Which pages do you need? Just those.', 'Hangi sayfalar lazım? Sadece onları alalım.'],
    'pdf-rotate': ['Upside down? I’m getting dizzy.', 'Ters mi duruyor? Başım döndü.'],
    'pdf-numbers': ['1, 2, 3… I love counting pages.', '1, 2, 3… Sayfa saymayı severim.'],
    'pdf-meta': ['Let’s peek at what the PDF says about itself.', 'PDF kendisi hakkında ne diyor, bakalım.'],
    color: ['HEX, RGB, HSL — all the same colour to me.', 'HEX, RGB, HSL — bana göre hepsi aynı renk.'],
    palette: ['Drop a photo, I’ll steal its colours.', 'Fotoğrafı bırak, renklerini aşırayım.'],
    'palette-gen': ['Let’s play with colours!', 'Hadi renklerle oynayalım!'],
    gradient: ['Two colours walk into a gradient…', 'İki renk bir geçişe girmiş…'],
    shadow: ['Every block deserves a nice shadow.', 'Her kutu güzel bir gölgeyi hak eder.'],
    favicon: ['Tiny icon, big personality.', 'Minik ikon, kocaman karakter.'],
    aspect: ['16:9? 4:3? I measure with my eye.', '16:9 mu 4:3 mü? Göz kararı ölçerim.'],
    'px-rem': ['Pixels and rems, best friends.', 'Piksel ile rem, kanka.'],
    translate: ['Merhaba, hello, hola! Which language?', 'Merhaba, hello, hola! Hangi dil?'],
    counter: ['Write away — I’ll count the letters.', 'Sen yaz, harfleri ben sayarım.'],
    case: ['UPPER, lower, Title — your call.', 'BÜYÜK, küçük, Başlık — sen seç.'],
    clean: ['Messy text? I’ll tidy it up.', 'Dağınık metin mi? Toparlarım.'],
    markdown: ['A few asterisks and it looks great.', 'Birkaç yıldız koy, şahane görünsün.'],
    diff: ['Spot the difference? Easy for me.', 'Farkı bul oyunu mu? Benim işim.'],
    fancy: ['Let’s make your text 𝓯𝓪𝓷𝓬𝔂.', 'Yazını biraz 𝓼𝓪𝓷𝓪𝓽𝓼𝓪𝓵 yapalım.'],
    lorem: ['Lorem ipsum… I don’t get it either.', 'Lorem ipsum… Ben de anlamıyorum.'],
    password: ['Strong password coming. I won’t peek.', 'Güçlü şifre geliyor. Söz, bakmayacağım.'],
    speak: ['Type it, I’ll read it out loud.', 'Sen yaz, ben sesli okuyayım.'],
    dictate: ['Talk to me, I’m all ears. Well… one eye.', 'Konuş, can kulağıyla dinliyorum. Yani… tek gözle.'],
    numwords: ['1234 → one thousand… you get it.', '1234 → bin iki yüz… anladın sen.'],
    roman: ['MMXXVI? The Romans loved this.', 'MMXXVI mı? Romalılar buna bayılırdı.'],
    morse: ['.... . .-.. .-.. --- 👋', '-- . .-. .... .- -... .- 👋'],
    cipher: ['Psst… let’s write in secret.', 'Psst… gizli gizli yazalım.'],
    nato: ['Alpha, Bravo, Argun!', 'Alfa, Bravo, Argun!'],
    unicode: ['Every character has a story.', 'Her karakterin bir hikâyesi var.'],
    readability: ['Easy to read? Let me take a look.', 'Okuması kolay mı? Bir bakayım.'],
    json: ['Messy JSON? I’ll line it up.', 'Dağınık JSON mu? Hizaya sokarım.'],
    yaml: ['Spaces matter. I’m counting.', 'Boşluklar önemli. Sayıyorum.'],
    csv: ['Commas and rows, my favourite.', 'Virgül ve satırlar, en sevdiğim.'],
    sql: ['SELECT * FROM good_vibes;', 'SELECT * FROM iyi_hisler;'],
    encode: ['Base64, URL, HTML — I decode them all.', 'Base64, URL, HTML — hepsini çözerim.'],
    hash: ['Same input, same hash. Always.', 'Aynı girdi, aynı hash. Her zaman.'],
    encrypt: ['Locked tight. Only your password opens it.', 'Kilitledim. Sadece şifren açar.'],
    jwt: ['Let’s see what’s inside that token.', 'Bakalım o token’ın içinde ne var.'],
    uuid: ['Fresh unique IDs, never repeated.', 'Taptaze benzersiz ID’ler, asla tekrar yok.'],
    time: ['1700000000? I know what time that is.', '1700000000 mı? Saati biliyorum.'],
    cron: ['Five stars, one schedule. I’ll explain.', 'Beş yıldız, bir takvim. Anlatayım.'],
    regex: ['Regex? Scary, but I’ve got your back.', 'Regex mi? Korkutucu ama arkandayım.'],
    url: ['Long link? I’ll take it apart.', 'Uzun link mi? Parça parça ayırırım.'],
    ts: ['JSON in, types out. Neat.', 'JSON ver, tipleri al. Tertemiz.'],
    css: ['Less bytes, same style.', 'Daha az bayt, aynı stil.'],
    base: ['Binary, hex, decimal — all friends.', 'İkilik, onaltılık, onluk — hepsi dost.'],
    chmod: ['755 or 644? Let’s set permissions.', '755 mi 644 mü? İzinleri ayarlayalım.'],
    http: ['404? Oh, I know that one.', '404 mü? Onu iyi bilirim.'],
    meta: ['Let’s make your page shine in search.', 'Sayfan aramada parlasın.'],
    keycode: ['Press any key. I’m watching.', 'Bir tuşa bas. İzliyorum.'],
    device: ['I can see your screen size. 👁️', 'Ekran boyutunu görüyorum. 👁️'],
    playground: ['Write some HTML, watch it come alive.', 'Biraz HTML yaz, canlansın.'],
    percent: ['What’s 20% of that? Ask me.', 'Bunun %20’si ne? Bana sor.'],
    vat: ['Numbers are my thing.', 'Hesap kitap bende.'],
    discount: ['Sale! Let’s see how much you save.', 'İndirim! Bakalım ne kadar kâr.'],
    tip: ['Splitting the bill? Fair and square.', 'Hesap bölüşülüyor mu? Kuruşu kuruşuna.'],
    loan: ['Let’s see what the monthly payment is.', 'Aylık taksit ne çıkıyor, bakalım.'],
    interest: ['Money growing on money. Nice.', 'Para parayı doğurur. Güzel.'],
    bmi: ['Just numbers — you look great anyway.', 'Sadece sayılar — sen zaten harikasın.'],
    grade: ['Let’s see that average. Fingers crossed!', 'Ortalamaya bakalım. Şans bizimle!'],
    fuel: ['Road trip? Let’s count the fuel.', 'Yola mı çıkıyoruz? Yakıtı hesaplayalım.'],
    'unit-price': ['Big pack or small? Let’s find the deal.', 'Büyük paket mi küçük mü? Kârlısını bulalım.'],
    speed: ['How fast? How far? How long?', 'Ne hızla? Ne kadar? Ne zamanda?'],
    sleep: ['Yawn… let’s time your sleep. 😴', 'Esneme… uykunu ayarlayalım. 😴'],
    units: ['Metres, feet, cups — I convert it all.', 'Metre, inç, bardak — hepsini çeviririm.'],
    dates: ['How many days till…? I’ll count.', 'Kaç gün kaldı…? Ben sayarım.'],
    zones: ['Is it morning there? Let’s check.', 'Orada sabah mı? Bakalım.'],
    stopwatch: ['Ready, set… go!', 'Hazır, işaret… başla!'],
    timer: ['Set it, I’ll keep an eye on it.', 'Kur, ben gözüm üstünde beklerim.'],
    pomodoro: ['Focus 25, rest 5. I’ll keep time.', '25 odak, 5 mola. Zamanı ben tutarım.'],
    random: ['Pick a number… any number.', 'Bir sayı tut… herhangi bir sayı.'],
    pick: ['Can’t decide? Let me pick.', 'Karar veremedin mi? Ben seçeyim.'],
    wheel: ['Spin it! Round and round…', 'Çevir! Dönsün dönsün…'],
    typing: ['How fast are those fingers?', 'Parmakların ne kadar hızlı?'],
    notepad: ['Jot it down, I’ll remember.', 'Yaz bir kenara, ben hatırlarım.'],
    metronome: ['Tick, tock, tick… feel the beat.', 'Tik, tak, tik… ritmi hisset.']
  };
  const MOOD = { Image: 'selam', PDF: 'mutlu', Design: 'mutlu', Text: 'dusunuyor', Developer: 'dusunuyor', Calculators: 'dusunuyor', Everyday: 'selam' };
  h.innerHTML = `<span class="ic appicon">${icon(T.s)}</span><div class="ht"><div class="crumb"><a class="chip" href="${home}#tools">${t('Tools')}</a><a class="chip hot" href="${home}#c-${T.c.toLowerCase()}">${cat(T.c)}</a><span class="no">№ ${String(TOOLS.indexOf(T) + 1).padStart(3, '0')}</span></div><h1>${name(T)}</h1><p>${desc(T)}</p></div>
    <div class="buddy" aria-hidden="true"><div class="bubble">${(LINE[T.k] || TIP[T.c] || TIP.Everyday)[lang == 'tr' ? 1 : 0]}</div>${window.ARGUN ? ARGUN(MOOD[T.c] || 'selam', 120, { float: true }) : ''}</div>`;
  main.prepend(h);
  store.set('recent', [k, ...store.get('recent', []).filter(x => x != k)].slice(0, 8));
}

// related tiles + footer
const end = document.createElement('section'); end.className = 'shell'; end.setAttribute('translate', 'no');
const rel = T ? [...TOOLS.filter(x => x.c == T.c && x.k != k), ...TOOLS.filter(x => x.c != T.c)].slice(0, 6) : [];
const arrow = icon('<path d="M7 17 17 7M8 7h9v9"/>');
end.innerHTML = `<div class="related"><h3>${t('More tools')}<a href="${home}#tools">${t('All 100 tools')} →</a></h3><ul class="tiles">${rel.map(x => `<li>${AT.tileHTML(x, TOOLS.indexOf(x) + 1)}</li>`).join('')}</ul></div>
  `;
main.after(end);
end.after(AT.footer(home, legal));

// ---------- helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bytes = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB';
const base = nm => (nm || 'file').replace(/\.[^.]+$/, '');
const loc = lang == 'tr' ? 'tr-TR' : undefined;
const nf = (n, d = 2) => !isFinite(n) ? '—' : Number(n).toLocaleString(loc, { maximumFractionDigits: d, minimumFractionDigits: 0 });
const num = v => { if (typeof v == 'number') return v; let s = String(v ?? '').trim().replace(/\s/g, ''); if (/,\d{1,2}$/.test(s) || (lang == 'tr' && /,/.test(s) && !/\.\d{1,2}$/.test(s))) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); const n = parseFloat(s); return isNaN(n) ? 0 : n };

async function copy(text, msg = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(msg) }
  catch (e) { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast(msg) }
}
function download(data, nm) {
  const url = typeof data == 'string' ? data : URL.createObjectURL(data);
  const a = document.createElement('a'); a.href = url; a.download = nm; document.body.append(a); a.click(); a.remove();
  if (typeof data != 'string') setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const scripts = {};
const load = src => scripts[src] || (scripts[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete scripts[src]; rej(new Error('Could not load ' + src)) }; document.head.append(s) }));
const vendor = f => load(root + 'assets/vendor/' + f);
function loadImage(src) {
  return new Promise((res, rej) => {
    const url = src instanceof Blob ? URL.createObjectURL(src) : src;
    const img = new Image(); img.decoding = 'async';
    img.onload = () => res(img);
    img.onerror = () => rej(new Error(t('This image format is not supported by your browser.')));
    img.src = url;
  });
}
const toBlob = (c, type = 'image/png', q) => new Promise(r => c.toBlob(r, type, q));
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }

// segmented control: <div class="seg" data-v="a"><button data-v="a">
function seg(el, cb) {
  const set = v => { el.dataset.v = v; $$('button', el).forEach(b => b.classList.toggle('on', b.dataset.v == v)) };
  set(el.dataset.v || $('button', el).dataset.v);
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.v); cb && cb(b.dataset.v) });
  return { get: () => el.dataset.v, set };
}

// file drop. opts: { accept, multiple, title, hint, mini, camera, onFiles(files) }
function drop(el, o) {
  el.classList.add('drop'); if (o.mini) el.classList.add('mini');
  const buddy = m => window.ARGUN ? ARGUN(m, o.mini ? 46 : 104) : '';
  el.innerHTML = `<span class="orb">${buddy('selam')}</span>
    <div><b>${o.title || 'Drop an image here'}</b><br><small>${o.hint || 'or click to choose · paste with ⌘V'}</small></div>
    ${o.camera ? `<div class="alt"><button type="button" class="btn sm" data-cam>${icon('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>')}Take a photo</button></div>` : ''}
    <input type="file" hidden ${o.accept ? `accept="${o.accept}"` : ''} ${o.multiple ? 'multiple' : ''}>`;
  if (o.mini) el.querySelector('div').style.textAlign = 'left';
  const inp = $('input', el);
  const ok = f => !o.accept || o.accept.split(',').some(a => { a = a.trim(); return a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : a.startsWith('.') ? f.name.toLowerCase().endsWith(a) : f.type == a });
  const give = list => { const fs = [...list].filter(ok); if (!fs.length) return toast('That file type is not supported here'); o.onFiles(o.multiple ? fs : [fs[0]]) };
  el.addEventListener('click', e => { if (e.target.closest('[data-cam]')) { const c = document.createElement('input'); c.type = 'file'; c.accept = 'image/*'; c.capture = 'environment'; c.onchange = () => give(c.files); c.click(); return } if (e.target != inp) inp.click() });
  inp.onchange = () => { give(inp.files); inp.value = '' };
  const setBuddy = m => { const b = el.querySelector('.orb'); if (b && b.dataset.m != m) { b.dataset.m = m; b.innerHTML = buddy(m) } };
  el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('over'); setBuddy('saskin') });
  el.addEventListener('dragleave', () => { el.classList.remove('over'); setBuddy('selam') });
  el.addEventListener('drop', e => { e.preventDefault(); el.classList.remove('over'); setBuddy('mutlu'); give(e.dataTransfer.files) });
  if (!o.noPaste) addEventListener('paste', e => {
    if (el.offsetParent === null && !o.always) return;
    const fs = [...e.clipboardData.items].filter(i => i.kind == 'file').map(i => i.getAsFile()).filter(Boolean);
    if (fs.length) { e.preventDefault(); give(fs) }
  });
  handoff.take().then(f => { if (f && ok(f)) give([f]); else if (f && o.onText && /^text\/|json/.test(f.type)) f.text().then(o.onText) });
  return { open: () => inp.click() };
}

const takeText = cb => handoff.take().then(f => { if (f && (/^text\/|json|yaml|csv/.test(f.type) || /\.(txt|md|json|csv|ya?ml)$/i.test(f.name))) f.text().then(cb) });

// ---------- calc: declarative form -> results ----------
// fields: {k, l, t:'num'|'text'|'area'|'sel'|'seg'|'check'|'range'|'date'|'time'|'color', v, o:[[v,label]], min, max, step, ph, h (half width), suf}
// run(values) -> { stats:[[label, value, highlight]], rows:[[label, value]], text, html, note }
const ci = icon('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>');
function calc(o) {
  const app = $('.app'), saved = o.save === false ? {} : store.get('c-' + k, {});
  const opt = f => (f.o || []).map(x => Array.isArray(x) ? x : [x, x]);
  const fld = f => {
    const v = saved[f.k] ?? f.v ?? '', lab = `<span>${f.l || ''}${f.t == 'range' ? ` <b data-rv="${f.k}"></b>` : ''}</span>`, cls = `f${f.h ? '' : ' full'}`;
    if (f.t == 'area') return `<label class="${cls}">${lab}<textarea class="in${f.mono ? ' mono' : ''}" data-k="${f.k}" placeholder="${esc(f.ph || '')}" style="min-height:${f.rows || 180}px" spellcheck="false">${esc(v)}</textarea></label>`;
    if (f.t == 'sel') return `<label class="${cls}">${lab}<select class="in" data-k="${f.k}">${opt(f).map(([a, b]) => `<option value="${esc(a)}" ${String(a) == String(v) ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>`;
    if (f.t == 'seg') return `<div class="${cls}">${lab}<div class="seg full" data-seg="${f.k}" data-v="${esc(v || opt(f)[0][0])}">${opt(f).map(([a, b]) => `<button type="button" data-v="${esc(a)}">${esc(b)}</button>`).join('')}</div></div>`;
    if (f.t == 'check') return `<label class="check ${f.h ? '' : 'full'}"><input type="checkbox" data-k="${f.k}" ${v ? 'checked' : ''}>${f.l}</label>`;
    if (f.t == 'range') return `<label class="${cls}">${lab}<input type="range" data-k="${f.k}" min="${f.min ?? 0}" max="${f.max ?? 100}" step="${f.step ?? 1}" value="${esc(v)}"></label>`;
    const type = { num: 'text', date: 'date', time: 'time', color: 'color', text: 'text', dt: 'datetime-local' }[f.t || 'num'];
    return `<label class="${cls}">${lab}<div class="row" style="flex-wrap:nowrap;gap:6px"><input class="in${f.t == 'num' || !f.t ? ' mono' : ''}" data-k="${f.k}" type="${type}" ${f.t == 'num' || !f.t ? 'inputmode="decimal"' : ''} placeholder="${esc(f.ph || '')}" value="${esc(v)}">${f.suf ? `<span class="muted small" style="min-width:24px">${f.suf}</span>` : ''}</div></label>`;
  };
  app.innerHTML = `<div class="cols ${o.wide ? '' : 'side-l'}" style="${o.wide ? 'grid-template-columns:1fr' : ''}"><div class="panel"><div class="fields" style="grid-template-columns:1fr 1fr">${o.fields.map(fld).join('')}</div>${o.extra || ''}</div><div class="stack" id="res"></div></div>`;
  app.querySelectorAll('.f.full,.check.full').forEach(e => e.style.gridColumn = '1/-1');
  const segs = {};
  $$('[data-seg]', app).forEach(el => segs[el.dataset.seg] = seg(el, go));
  const vals = () => { const v = {}; o.fields.forEach(f => { if (f.t == 'seg') v[f.k] = segs[f.k].get(); else { const el = $(`[data-k="${f.k}"]`, app); if (!el) return; v[f.k] = el.type == 'checkbox' ? el.checked : el.value } }); return v };
  let last;
  function go() {
    const v = vals(); if (o.save !== false) store.set('c-' + k, v);
    $$('[data-rv]', app).forEach(b => b.textContent = v[b.dataset.rv]);
    let r; try { r = o.run(v, { num, nf }) || {} } catch (e) { console.error(e); r = { note: 'Check the values.' } }
    last = r;
    const res = $('#res');
    res.innerHTML = (r.stats ? `<div class="stats">${r.stats.map(([a, b, hl]) => `<div class="stat${hl ? ' hl' : ''}"><b>${b}</b><span>${a}</span></div>`).join('')}</div>` : '')
      + (r.rows ? `<div class="panel"><dl class="kv">${r.rows.map(([a, b], i) => `<dt>${a}</dt><dd translate="no">${b}</dd><button data-ri="${i}" title="Copy">${ci}</button>`).join('')}</dl></div>` : '')
      + (r.text != null ? `<div class="panel stack" style="gap:10px"><textarea class="in ${o.mono === false ? '' : 'mono'}" readonly style="min-height:${o.outRows || 220}px">${esc(r.text)}</textarea><div class="row end">${o.dl ? `<button class="btn sm" data-dl>Download</button>` : ''}<button class="btn sm pri" data-cp>Copy</button></div></div>` : '')
      + (r.html || '') + (r.note ? `<p class="note">${r.note}</p>` : '');
  }
  app.addEventListener('input', e => { if (e.target.closest('.fields')) go() });
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-ri],[data-cp],[data-dl]'); if (!b || !last) return;
    if (b.dataset.ri != null) copy(String(last.rows[+b.dataset.ri][1]).replace(/<[^>]+>/g, ''));
    else if (b.hasAttribute('data-cp')) copy(last.text);
    else download(new Blob([last.text], { type: 'text/plain' }), o.dl);
  });
  if (o.takeText) takeText(s => { const el = $(`[data-k="${o.takeText}"]`, app); if (el) { el.value = s; go() } });
  go();
  return { go, vals, el: app };
}

window.UI = { $, $$, esc, bytes, base, copy, download, load, vendor, loadImage, toBlob, canvas, seg, drop, toast, icon, store, takeText, calc, nf, num, t, lang };
AT.translate();
})();
