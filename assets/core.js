// Shared helpers for home + tool pages: links, icons, storage, toast, file handoff, ⌘K palette, TR/EN.
(() => {
const file = location.protocol === 'file:';
const root = document.documentElement.dataset.root || './';
const href = k => root + k + '/' + (file ? 'index.html' : '');
const icon = (s, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`;
const store = {
  get(k, d) { try { const v = localStorage.getItem('at-' + k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem('at-' + k, JSON.stringify(v)) } catch (e) {} }
};

// ---------- language ----------
const lang = store.get('lang', 'en') == 'tr' ? 'tr' : 'en';
document.documentElement.lang = lang;
const D = window.TR_DICT || {}, P = window.TR_PATTERNS || [];
const CAT_TR = { Image: 'Görsel', PDF: 'PDF', Design: 'Tasarım', Text: 'Metin', Developer: 'Geliştirici', Calculators: 'Hesaplama', Everyday: 'Günlük', All: 'Tümü' };
function t(s) {
  if (lang != 'tr' || s == null) return s;
  const k = String(s).trim(); if (!k) return s;
  let r = D[k];
  if (r == null) for (const [re, rep] of P) { if (re.test(k)) { r = k.replace(re, rep); break } }
  return r == null ? s : String(s).replace(k, r);
}
const name = x => lang == 'tr' && x.tn ? x.tn : x.n;
const desc = x => lang == 'tr' && x.td ? x.td : x.d;
const cat = c => lang == 'tr' ? CAT_TR[c] || c : c;
const SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|INPUT)$/;
function walk(n) {
  if (n.nodeType == 3) { const v = n.nodeValue; if (v.trim()) { const r = t(v); if (r !== v) n.nodeValue = r } return }
  if (n.nodeType != 1 || /^(SCRIPT|STYLE)$/.test(n.tagName) || n.closest('[translate=no],.out')) return;
  for (const a of ['placeholder', 'title', 'aria-label']) if (n.hasAttribute(a)) { const v = n.getAttribute(a), r = t(v); if (r !== v) n.setAttribute(a, r) }
  if (SKIP.test(n.tagName)) return;
  if (n.tagName == 'SELECT') { n.querySelectorAll('option').forEach(o => { const r = t(o.textContent); if (r !== o.textContent) o.textContent = r }); return }
  for (const c of n.childNodes) walk(c);
}
function translate() {
  if (lang != 'tr') return;
  walk(document.body);
  document.querySelectorAll('select option').forEach(o => { const r = t(o.textContent); if (r !== o.textContent) o.textContent = r });
  new MutationObserver(ms => ms.forEach(m => {
    if (m.type == 'characterData') { const p = m.target.parentElement; if (p && !SKIP.test(p.tagName) && !p.closest('[translate=no],.out')) { const r = t(m.target.nodeValue); if (r !== m.target.nodeValue) m.target.nodeValue = r } }
    else { m.addedNodes.forEach(walk); if (m.target.tagName == 'SELECT') m.target.querySelectorAll('option').forEach(o => { const r = t(o.textContent); if (r !== o.textContent) o.textContent = r }) }
  })).observe(document.body, { childList: true, subtree: true, characterData: true });
}
function langSwitch() {
  const el = document.createElement('div'); el.className = 'lang'; el.setAttribute('translate', 'no');
  el.innerHTML = `<button data-l="en" class="${lang == 'en' ? 'on' : ''}">EN</button><button data-l="tr" class="${lang == 'tr' ? 'on' : ''}">TR</button>`;
  el.onclick = e => { const b = e.target.closest('[data-l]'); if (b && b.dataset.l != lang) { window.DIL ? DIL.set(b.dataset.l) : store.set('lang', b.dataset.l); location.reload() } };
  return el;
}

// ---------- toast ----------
let tEl, tT;
function toast(msg) {
  if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; tEl.setAttribute('role', 'status'); tEl.innerHTML = (window.ARGUN ? ARGUN('mutlu', 30) : '') + '<span></span>'; document.body.append(tEl) }
  tEl.querySelector('span').textContent = t(msg); tEl.classList.add('on');
  clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('on'), 1900);
}

// ---------- file handoff (home drop -> tool) ----------
function idb(mode, fn) {
  return new Promise((res, rej) => {
    let r; try { r = indexedDB.open('argun-tools', 1) } catch (e) { return rej(e) }
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onerror = () => rej(r.error);
    r.onsuccess = () => { const tx = r.result.transaction('kv', mode); const q = fn(tx.objectStore('kv')); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error) };
  });
}
const handoff = {
  put: f => idb('readwrite', s => s.put({ f, t: Date.now() }, 'handoff')).catch(() => {}),
  async take() {
    try { const v = await idb('readonly', s => s.get('handoff')); if (!v) return null; await idb('readwrite', s => s.delete('handoff')); return Date.now() - v.t < 60000 ? v.f : null } catch (e) { return null }
  }
};

// ---------- search ----------
const hay = x => (x.n + ' ' + x.d + ' ' + (x.tn || '') + ' ' + (x.td || '') + ' ' + x.t + ' ' + x.c + ' ' + (CAT_TR[x.c] || '')).toLocaleLowerCase('tr');
const search = s => { const w = s.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean); return TOOLS.filter(x => w.every(q => hay(x).includes(q))) };

// ---------- ⌘K palette ----------
function palette() {
  if (document.querySelector('.cmdk')) return;
  const el = document.createElement('div'); el.className = 'cmdk';
  el.innerHTML = `<div class="box" role="dialog" aria-label="${t('Find a tool')}"><label>${icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')}<input placeholder="${t('Search 100 tools…')}" autocomplete="off" spellcheck="false"></label><ul></ul><div class="hint"><span><kbd>↑</kbd> <kbd>↓</kbd> ${t('move')}</span><span><kbd>↵</kbd> ${t('open')}</span><span><kbd>esc</kbd> ${t('close')}</span></div></div>`;
  document.body.append(el);
  const inp = el.querySelector('input'), ul = el.querySelector('ul');
  let list = [], sel = 0;
  const close = () => el.remove();
  const draw = () => {
    list = inp.value.trim() ? search(inp.value.trim()) : TOOLS;
    sel = Math.min(sel, Math.max(0, list.length - 1));
    ul.innerHTML = list.length ? list.map((x, i) => `<li class="${i == sel ? 'on' : ''}"><a href="${href(x.k)}"><i>${icon(x.s)}</i>${name(x)}<span>${cat(x.c)}</span></a></li>`).join('') : `<div class="none">${window.ARGUN ? ARGUN('saskin', 70) : ''}${t('No tool for that — yet.')}</div>`;
    const on = ul.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  };
  inp.oninput = () => { sel = 0; draw() };
  inp.onkeydown = e => {
    if (e.key == 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % (list.length || 1); draw() }
    else if (e.key == 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + list.length) % (list.length || 1); draw() }
    else if (e.key == 'Enter' && list[sel]) location.href = href(list[sel].k);
    else if (e.key == 'Escape') close();
  };
  el.onclick = e => { if (e.target == el) close() };
  draw(); inp.focus();
}
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() == 'k') { e.preventDefault(); const c = document.querySelector('.cmdk'); c ? c.remove() : palette() } });

// ---------- theme (light / dark, remembered) ----------
const theme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function toggleTheme() { const n = theme() == 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = n; store.set('theme', n) }

// ---------- shared header: letter-cube logo · nav · search · theme · EN/TR · category strip ----------
const logo = home => `<a class="logo" href="${home}" aria-label="Argun Tools"><svg class="lmark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#121212"/><circle cx="32" cy="33" r="20" fill="#FBEDE0"/><g class="lpupil"><circle cx="37.5" cy="28.5" r="9.5" fill="#FF4A1C"/><circle cx="37.5" cy="28.5" r="4" fill="#121212"/><circle cx="41" cy="25" r="2.4" fill="#FBEDE0"/></g><path d="M14 51q18 9 36 0" fill="none" stroke="#FF4A1C" stroke-width="3.5" stroke-linecap="round"/></svg><span class="lword">argun<i>·</i>tools</span></a>`;
function header(home, active) {
  const h = document.createElement('header'); h.className = 'top'; h.setAttribute('translate', 'no');
  h.innerHTML = `<div class="hdr">${logo(home)}
    <nav><a href="${home}#tools">${t('All tools')}</a><a href="https://argun.dev">argun.dev</a></nav>
    <div class="tools"><button class="icon-btn find" type="button" aria-label="${t('Search')} (⌘K)" title="${t('Search')} (⌘K)">${icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>')}</button>
    <button class="icon-btn" type="button" data-theme-toggle aria-label="${t('Night mode')}" title="${t('Night mode')}"><svg class="ico moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" stroke="none"/></svg><svg class="ico sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg></button>
    <span class="lslot"></span></div></div>
    <div class="strip"><div class="strip-in">${CATS.map(c => `<a href="${home}#c-${c.toLowerCase()}"${active == c ? ' class="on"' : ''}>${cat(c)}</a>`).join('')}</div></div>`;
  h.querySelector('.lslot').replaceWith(langSwitch());
  h.querySelector('.find').onclick = palette;
  h.querySelector('[data-theme-toggle]').onclick = toggleTheme;
  return h;
}
// ---------- shared footer ----------
function footer(home, legal) {
  const f = document.createElement('footer'); f.className = 'foot'; f.setAttribute('translate', 'no');
  f.innerHTML = `<div class="foot-in">
    <div class="foot-brand">${window.ARGUN ? ARGUN('mutlu', 86) : ''}<div><strong>Argun Tools</strong><p>${t('100 small, free tools by Argun. Most of them run entirely in your browser.')}</p><div data-social></div></div></div>
    <div class="foot-cols">
      <div><h4>${t('Tools')}</h4>${CATS.map(c => `<a href="${home}#c-${c.toLowerCase()}">${cat(c)}</a>`).join('')}</div>
      <div><h4>argun.dev</h4><a href="https://decoded.argun.dev/">${t('Blog & videos')}</a><a href="https://games.argun.dev">${t('Games')}</a><a href="https://coop.argun.dev">Coop</a><a href="https://arena.argun.dev">Arena</a><a href="https://sound.argun.dev">${lang == 'tr' ? 'Ses' : 'Sound'}</a><a href="https://art.argun.dev">${lang == 'tr' ? 'Sanat' : 'Art'}</a><a href="https://focus.argun.dev">${lang == 'tr' ? 'Odak' : 'Focus'}</a><a href="mailto:hello@argun.dev">hello@argun.dev</a></div>
      <div><h4>${t('Legal')}</h4><a href="${legal('privacy')}">${t('Privacy Policy')}</a><a href="${legal('terms')}">${t('Terms of Service')}</a><a href="${legal('licenses')}">${t('Licenses')}</a></div>
    </div></div>
    <div class="copy"><span>© ${new Date().getFullYear()} argun.dev · tools</span><span>${t('Made with one eye, thought through twice.')} 👁️</span></div>`;
  return f;
}

const tileHTML = (x, n) => `<a class="tile" data-c="${x.c}" href="${href(x.k)}"><span class="ti appicon">${icon(x.s)}</span><span class="tn">${String(n).padStart(3, '0')}</span><span class="tg">${icon('<path d="M7 17 17 7M8 7h9v9"/>')}</span><b>${name(x)}</b><small>${desc(x)}</small></a>`;

window.AT = { footer, toggleTheme, theme, tileHTML, href, icon, store, toast, handoff, palette, file, lang, t, name, desc, cat, search, header, translate, CAT_TR };
})();
